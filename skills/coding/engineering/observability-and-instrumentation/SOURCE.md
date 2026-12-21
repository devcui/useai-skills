# Source and adaptation record

- Upstream: https://github.com/addyosmani/agent-skills
- Pinned commit: `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`
- Upstream version: `0.6.20` (the pinned commit equals the latest published release tag checked at import)
- Upstream path: `skills/observability-and-instrumentation`
- Author: Addy Osmani
- License: MIT (the upstream `LICENSE` is retained beside this record)
- Import date: 2026-12-21

## Imported content

The import contains `SKILL.md`, `references/shared/observability-checklist.md`, and a verbatim copy of the repository-level MIT `LICENSE`. The rest of the upstream collection was not imported.

## Local changes

- Rebuilt the frontmatter in USEAI's required format, condensed the description to one sentence, recorded the upstream version and commit in metadata, and added `Related skills`.
- Added a `USEAI boundaries` section: instrumentation requires accepted scope or an observability review task; repository logging, privacy, retention, and provider conventions apply; `error-handling-and-diagnostics` remains the owner of safe logs and redaction; examples must not be treated as verified SDK behavior.
- Replaced references to unimported pack skills with `evidence-and-troubleshooting` and the owning USEAI diagnostic guidance. The observability checklist now points to `error-handling-and-diagnostics` for the safe-logging rule.
- Changed logging examples to tokenized identifiers and allowlisted error codes. Correlation IDs are generated internally or accepted only from a configured trusted ingress after bounded charset and length validation; an untrusted `x-request-id` is replaced. Retry ownership is assigned to `async-state-and-retries`.
- Scoped the checklist, metrics, tracing, and verification items to the adopted telemetry scope and service risk while keeping the technical process and alerting guidance. All text files use LF line endings.

See the repository-level `THIRD_PARTY_NOTICES.md` for the collection attribution.
