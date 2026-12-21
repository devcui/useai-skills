# Source and adaptation record

- Upstream: https://github.com/addyosmani/agent-skills
- Pinned commit: `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`
- Upstream version: `0.6.20` (the pinned commit equals the latest published release tag checked at import)
- Upstream path: `skills/deprecation-and-migration`
- Author: Addy Osmani
- License: MIT (the upstream `LICENSE` is retained beside this record)
- Import date: 2026-12-21

## Imported content

The import contains the upstream `SKILL.md` and a verbatim copy of the repository-level MIT `LICENSE`. The rest of the upstream collection was not imported.

## Local changes

- Rebuilt the frontmatter in USEAI's required format, condensed the description to one sentence, recorded the upstream version and commit in metadata, and added `Related skills`.
- Added a `USEAI boundaries` section that distinguishes in-repository callers from independently deployed consumers, public contracts, schemas, and live data: internal paths are updated and removed in the same change, while compatibility stages for independent consumers belong to one accepted migration plan with an explicit boundary and recovery path.
- Qualified the incremental-consumer, replacement-evidence, and old-system removal steps with that same distinction: internal replacements use updated callers and checks as evidence, while independent consumers need production proof or an accepted rollout. Recorded the compatibility phases under `delivery-and-review-workflow` and replaced the unimported `incremental-implementation` reference.
- Replaced the unconditional "every migration has a tested down path" and "every step is reversible" claims with a tested rollback or forward-recovery plan that accounts for data impact. Destructive contract steps now state that reverting code cannot restore dropped data and require their own verified recovery; verification items are separated for internal and independent migrations.
- Removed any implication that this skill authorizes commits, pushes, schema changes, or deletion by itself; the owning USEAI skills remain authoritative. The technical migration patterns and database expand/contract example were retained. All text files use LF line endings.

See the repository-level `THIRD_PARTY_NOTICES.md` for the collection attribution.
