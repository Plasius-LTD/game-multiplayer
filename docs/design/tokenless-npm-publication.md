# Tokenless npm publication

Tracked work: Task #19, site Story #2571, Feature #1597 and Epic #1596. The inherited stored flag is `platform.public-artifact-integrity.enabled`; mandatory release checks remain unconditional and no product capability changes apply.

Reuse the reviewed Schema 1.5.4 workflow and retirement helper byte-for-byte. All public releases use this repository's main `cd.yml`, hosted OIDC and protected `production` environment. Remove the obsolete first-publication input and credential branch. Keep the legacy helper API only as a permanent rejection boundary; it must not read credentials, inspect a descriptor or contact npm. Retain historical success cases as rejection regressions and every negative input/network case.

The ordinary publisher requires GitHub OIDC, uses distinct empty user/global npm configuration files, and cleans them on success or failure. Current-main, exact source CI, sealed tarball, signature/provenance, version/changelog preparation and all package-specific build/privacy/security checks remain intact. Read-only pack follows the shared template with neither production environment nor OIDC privileges; it cannot publish or create releases and is not a registration exception for this already registered package.

Tests cover the real shell's immutable arguments, distinct config acceptance by the npm client, absence of OIDC, stale main, fetch/publish failure propagation, temporary cleanup and permanent refusal of every old enrollment. Existing functional tests, coverage thresholds and changed-helper combined LCOV remain mandatory. Verify source/main CI and a normal unused-version OIDC release, registry integrity/provenance/signatures, anonymous consumers and the exact Trusted Publisher. Preserve other owners' branches, runner refs and repository membership; freeze source and restore full main protection after any controlled merge.

No npm publishing secret may be created or restored. Rollback holds publication and repairs the pipeline. Historical documentation for ADR 0004 is superseded. Completion requires the verified repository release, not merely deleted credentials or passing static tests.
