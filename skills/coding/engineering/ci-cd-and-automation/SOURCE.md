# Source and adaptation record

- Upstream: https://github.com/addyosmani/agent-skills
- Pinned commit: `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`
- Upstream version: `0.6.20` (the pinned commit equals the latest published release tag checked at import)
- Upstream path: `skills/ci-cd-and-automation`
- Author: Addy Osmani
- License: MIT (the upstream `LICENSE` is retained beside this record)
- Import date: 2026-12-21

## Imported content

The import contains the upstream `SKILL.md` and a verbatim copy of the repository-level MIT `LICENSE`. The rest of the upstream collection was not imported.

## Local changes

- Rebuilt the frontmatter in USEAI's required format, condensed the description to one sentence, recorded the upstream version and commit in metadata, and added `Related skills`.
- Added a `USEAI boundaries` section: pipeline changes need accepted scope and repository authority; checks come from repository commands and USEAI testing and constraint choices; the skill does not commit, push, merge, approve, or deploy by itself; example action versions must be checked against current official documentation.
- Changed the gate diagram from a universal requirement to a selectable template and removed the coverage flag from the basic test example.
- Removed automatic commit and push instructions from the CI-failure loop, routed test failures to `evidence-and-troubleshooting` and `testing-strategy`, and conditioned preview deployments on accepted scope and project support.
- Presented review, checks, branch protection, and auto-merge as team-chosen policies; allowed warning-only checks; required recording omitted example gates and allowed rollback or recovery plans.
- Pinned the example GitHub Actions to full commit SHAs resolved from the official v6 tags on 2026-12-21, added or assumed minimal `contents: read` permissions, and changed example CLIs to lockfile-installed binaries rather than unpinned `npx` downloads, including the secret-bearing deploy and rollback jobs. Removed the coverage flag from the caching example.
- The illustrative YAML and the rest of the upstream guidance otherwise remain as published. All text files use LF line endings.

See the repository-level `THIRD_PARTY_NOTICES.md` for the collection attribution.
