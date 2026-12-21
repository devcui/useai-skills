# Source and adaptation record

- Upstream: https://github.com/addyosmani/agent-skills
- Pinned commit: `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`
- Upstream version: `0.6.20` (the pinned commit equals the latest published release tag checked at import)
- Upstream path: `skills/constraint-driven-development`
- Author: Addy Osmani
- License: MIT (the upstream `LICENSE` is retained beside this record)
- Import date: 2026-12-21

## Imported content

The import contains `SKILL.md`, `references/floor-guard.md`, `scripts/quality-gate.mjs`, and a verbatim copy of the repository-level MIT `LICENSE`. The rest of the upstream collection was not imported.

## Local changes

- Rebuilt the frontmatter in USEAI's required format, condensed the description to one sentence, recorded the upstream version and commit in metadata, and added `Related skills`.
- Added a `USEAI boundaries` section: constraints require accepted scope; an existing accepted constraints document is reused; non-interactive work uses only supported floors; numeric thresholds are optional; and testing, delivery, and pipeline ownership stay with the named USEAI skills.
- Replaced references to unimported pack skills and slash commands with the owning USEAI skills or neutral accepted-workflow language. QA gates now point to `testing-strategy`, `delivery-and-review-workflow`, `ci-cd-and-automation`, and `shipping-and-launch`.
- Required a recorded reason instead of specifically a commit message for changed tests, and routed an instruction-file pointer to the repository's active instruction file once rather than unconditionally writing both `AGENTS.md` and `CLAUDE.md`.
- Reframed the upstream numeric examples as optional project-chosen starting points, removed coverage as a guessed default, and required the validation cadence in `testing-strategy` rather than a full run after every edit.
- Added the `wcag22aa` tag to the example axe command so the illustration includes the accessibility baseline owned by the current USEAI Web rules.
- Replaced the concrete rows in the `CONSTRAINTS.md` template with placeholders so the template does not mint numeric gates, and clarified that only user- or repository-adopted dimensions belong in the enforced table. Reframed the coverage example's rationale so coverage never becomes a reason to add tests by itself.
- The `references/floor-guard.md` reference implementation and `scripts/quality-gate.mjs` are unchanged. All text files use LF line endings.

See the repository-level `THIRD_PARTY_NOTICES.md` for the collection attribution.
