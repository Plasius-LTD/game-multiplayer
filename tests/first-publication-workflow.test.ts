import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";

const workflow = readFileSync(new URL("../.github/workflows/cd.yml", import.meta.url), "utf8");
const step = workflow.split("\n      - name: Publish package through npm OIDC\n")[1]?.split("\n      - name:")[0] ?? "";
const body = step.split("        run: |\n")[1]?.split("\n").map(line => line.replace(/^ {10}/u, "")).join("\n");

describe("first registration CD isolation", () => {
  it("removes enrollment and allows only the ordinary trusted publisher", () => {
    expect(workflow).not.toMatch(/first_publication|NPM_TOKEN|NPM_BOOTSTRAP|NODE_AUTH_TOKEN|_authToken/u);
    expect(existsSync(new URL("../.github/npm-first-publication.json", import.meta.url))).toBe(false);
    expect(step).toContain("if: steps.release.outputs.should_publish_npm == 'true'");
    expect(step).not.toContain("continue-on-error");
    expect(workflow.match(/npm publish /gu)).toHaveLength(1);
    expect(workflow).toContain("id-token: write");
    expect(workflow).toContain("environment: production");
  });

  it.each([
    ["present", "0", "0", "a".repeat(40), 0, true],
    ["present", "0", "17", "a".repeat(40), 17, true],
    ["", "0", "0", "a".repeat(40), 1, false],
    ["present", "1", "0", "a".repeat(40), 1, false],
    ["present", "0", "0", "b".repeat(40), 1, false],
  ] as const)("cleans empty configurations and fails closed (OIDC %s, fetch %s, publish %s, main %s)", (oidcAvailability, fetchStatus, publishStatus, remote, expected, published) => {
    expect(body).toBeDefined();
    const directory = mkdtempSync(join(tmpdir(), "arcade-first-release-test-"));
    const marker = join(directory, "published");
    const mocks = `
git() { if [ "$1" = fetch ]; then return "$FETCH_STATUS"; elif [ "$1" = rev-parse ]; then if [ "$2" = HEAD ]; then printf '%s' "$EXPECTED_SHA"; else printf '%s' "$REMOTE_SHA"; fi; else return 99; fi; }
npm() {
  [ "$1" = publish ] && [ "$2" = ./sealed.tgz ] && [ "$3" = --ignore-scripts ] || return 98
  [ "$NPM_CONFIG_USERCONFIG" != "$NPM_CONFIG_GLOBALCONFIG" ] || return 96
  [ -f "$NPM_CONFIG_USERCONFIG" ] && [ ! -s "$NPM_CONFIG_USERCONFIG" ] || return 95
  [ -f "$NPM_CONFIG_GLOBALCONFIG" ] && [ ! -s "$NPM_CONFIG_GLOBALCONFIG" ] || return 94
  command npm --version >/dev/null || return 93
  printf '%s' "$*" > "$PUBLISH_MARKER"
  return "$PUBLISH_STATUS"
}
`;
    const revalidation = workflow.split("      - name: Revalidate exact main immediately before npm publication\n")[1]?.split("\n      - name:")[0];
    const revalidateRun = revalidation?.split("        run: |\n")[1];
    if (!revalidateRun) throw new Error("Exact-main revalidation must exist before publication.");
    const revalidateBody = revalidateRun.split("\n").map(line => line.replace(/^ {10}/u, "")).join("\n");
    try {
      const result = spawnSync("bash", ["-c", mocks + revalidateBody + "\n" + body], { encoding: "utf8", env: {
        PATH: process.env.PATH, RUNNER_TEMP: directory, EXPECTED_SHA: "a".repeat(40), REMOTE_SHA: remote,
        ACTIONS_ID_TOKEN_REQUEST_URL: oidcAvailability, ACTIONS_ID_TOKEN_REQUEST_TOKEN: oidcAvailability, FETCH_STATUS: fetchStatus, PUBLISH_STATUS: publishStatus,
        TARBALL: "sealed.tgz", DIST_TAG: "latest", PUBLISH_MARKER: marker,
      } });
      expect(result.status, result.stderr).toBe(expected);
      expect(existsSync(marker)).toBe(published);
      if (published) expect(readFileSync(marker, "utf8")).toContain("--access public --provenance --registry https://registry.npmjs.org --tag latest");
      expect(readdirSync(directory).filter(name => name !== "published")).toEqual([]);
      expect(result.stdout + result.stderr).not.toContain("synthetic-test-credential");
    } finally { rmSync(directory, { recursive: true, force: true }); }
  });
});
