# Changelog

## [Unreleased]

- Refresh published Schema and Plasius glob dependencies, patch minimatch to 11.0.10, and retain qualified build-tool versions that pass the embedded-matcher regression.

## [0.1.2] - 2026-12-01

- Require the shared tokenless OIDC release contract, permanently reject legacy credential registration, and isolate npm configuration during publication.

## [0.1.1] - 2026-12-01

- Update ESLint's development-only `cross-spawn` lock entry to 7.1.2 for
  GHSA-ghv9-86vm-4v8m, with installed parser/escaping regressions and a real
  child-process argument control; public runtime APIs are unchanged (#12).

- Retire verified first-registration enrollment and require ordinary npm Trusted
  Publishing, with a real-checkout regression preventing accidental re-enrollment (#12).

## [0.1.0] - 2026-11-25

- Replace remaining external Picomatch implementations with the verified public
  Plasius Glob 1.0.2 adapter and its exact Minimatch 11.0.9 engine. Validate all
  installed package identities/code and preserve complete test discovery (#8).

- Replace tsup's embedded Picomatch build dependency with direct esbuild and
  TypeScript declaration generation, preserving independent public entry formats
  and the exact packed inventory; external test-tool removal remains tracked
  separately (#8).

- Adopt the shared Schema first-registration template with the standard temporary
  `NPM_TOKEN`, exact enrollment and subsequent tokenless OIDC handover (#12).

- Reuse Schema release-note preparation and validation, preserving authored
  history and rejecting empty or placeholder release notes before publication.

- Add terminal runtime result preparation, immutable uncertain-commit replay,
  strict completed/abandoned records, exact ranking partitions, eligible-only
  projections and count-only telemetry (#2).
- Keep active participant aliases and departed slots pinned; reject connection
  replacements without advancing generation and all generation rollback.
- Add strict private room/public view contracts, revision/epoch-bound lifecycle
  candidates, fresh-policy reconnect and bounded mutual matchmaking plans (#1).
- Add runtime-backed authority with leases, connection fencing, public projections,
  preset signals and fail-closed overload/cancellation.
- Add a lazy native Azure event adapter with server-only updates, replay fencing,
  bounded acknowledgements/buffering, deadlines and cancellation.
- Establish schema-baseline legal/privacy/tooling controls, exact dual-module
  tarball verification and combined coverage including release safeguards.
- Keep CI coverage invocation compatible with both Vitest and Node privacy
  reporting while retaining all coverage thresholds and combined LCOV gates.
- Reuse the reviewed default-off main CD first-registration route, pending
  operator credential approval and permanent OIDC handover.

[Unreleased]: https://github.com/Plasius-LTD/game-multiplayer/compare/v0.1.2...HEAD
[0.1.0]: https://github.com/Plasius-LTD/game-multiplayer/releases/tag/v0.1.0
[0.1.1]: https://github.com/Plasius-LTD/game-multiplayer/releases/tag/v0.1.1
[0.1.2]: https://github.com/Plasius-LTD/game-multiplayer/releases/tag/v0.1.2
