# ADR 0004: Shared Schema package registration

> Superseded by [ADR-0006](./adr-0006-tokenless-npm-publication.md). Historical token registration instructions below are no longer authorized.

Status: Accepted; initial registration verified, ordinary OIDC handover validation remains required.
Date: 2026-11-24. Package Task #12, site Story #2547 and Feature #1597.

Adopt the shared Schema registration workflow, helper and tests using the standard
`NPM_TOKEN` name. Only the reviewed descriptor differs by repository. This replaces
any earlier package-specific credential route while preserving its admission,
immutable artifact, exact-main CI, provenance and production requirements.

The first version is 0.1.0; the release pipeline owns version and changelog
promotion. Registration is explicit and default-off. Normal releases use OIDC
without a credential fallback. Retire enrollment after registry verification and
validate the trusted publisher with an ordinary release before its first-use
window expires. Existing source-delivery ownership and security gates remain.

See [the delivery design](../design/shared-first-registration.md) for admission,
operator setup, cleanup and requirements-derived validation.

On 25 November 2026, production CD 45655022265 published version 0.1.0 from
`f1315de6728feed14963fe89b6bbab6787cd7d8f`. Registry integrity, provenance,
signatures and every CJS/ESM public entry point passed verification. Retire the
enrollment descriptor while preserving the shared registration step and helper;
ordinary OIDC publication must validate the trusted-publisher binding before this
Task can close. A regression against the actual checkout prevents accidental
enrollment restoration.
