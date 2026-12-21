# Source and adaptation record

- Upstream: https://github.com/DietrichGebert/ponytail
- Pinned commit: `c01848810e995f356b91dfcf5d1d24fa8c5dda67`
- Upstream version: `5.4.0` (`package.json`)
- Release comparison: the imported `skills/ponytail/SKILL.md` is unchanged from the `v5.4.0` release (commit `4b36f09c2754e7663f93afe1ee8b79b684e59356`), although upstream `main` was four commits later and changed README, hooks, benchmark, localization, asset, and test files outside this skill at selection.
- Upstream path: `skills/ponytail`
- Author: DietrichGebert
- License: MIT (the upstream `LICENSE` is retained beside this record)
- Import date: 2026-12-21

## Imported content

The import contains the upstream `skills/ponytail/SKILL.md` as the local `minimal-complete-change/SKILL.md` plus a verbatim copy of the repository-level MIT `LICENSE`. Upstream hooks, slash commands, session telemetry, benchmark material, installation adapters, and repository-level documentation were not imported.

## Local changes

- Renamed the local skill and directory from `ponytail` to `minimal-complete-change` so its trigger and purpose are clear without the upstream persona name. Rebuilt the frontmatter in USEAI's required format, condensed the description to one sentence, recorded the upstream version and commit in metadata, and added `Related skills`.
- Removed persistent-session activation, level commands, and harness-specific persona automation. The guidance is now an on-demand reference, with current user instructions, accepted scope, and repository conventions taking priority.
- Replaced the rule that made a vague request silently receive the smallest implementation with an explicit choice: state a safe narrow reading inside the accepted scope, or ask one concise question when the gap is a user-owned product decision.
- Changed the smallest-diff rule to require every caller, test, fixture, migration, and cleanup the accepted task needs and to forbid shrinking scope; deletion is limited to what the accepted change makes obsolete.
- Kept the anti-bloat reuse ladder, required-safeguard list, small-test rule, and shortcut-comment convention. All text files use LF line endings.

See the repository-level `THIRD_PARTY_NOTICES.md` for the collection attribution.
