# ADR-0006: Require tokenless npm publication

- Status: Accepted
- Date: 2026-12-01
- Tracked work: Task #19, site Story #2571 / Feature #1597

## Context

The owner requires every npm release to work from its owning repository without stored npm publishing credentials. Removing the registration descriptor alone leaves an obsolete credential-capable workflow branch in place.

## Decision

Adopt Schema 1.5.4's reviewed workflow and permanent legacy-helper rejection. Use only main `cd.yml` / production / hosted OIDC with empty npm configs and the existing immutable artifact checks. Keep all package-specific builds, runtime APIs, tests and quality thresholds. Read-only pack has no publication authority. ADR 0004's credential admission is retired.

## Consequences

Missing OIDC or failed validation holds the release; there is no token fallback. Confirm the ordinary OIDC publication and consumers before completion. See the [design](../design/tokenless-npm-publication.md) for source, artifact, coverage, trust and cleanup requirements.
