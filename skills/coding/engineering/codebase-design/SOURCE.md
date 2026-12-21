# Source and adaptation record

- Upstream: https://github.com/mattpocock/skills
- Pinned commit: `6634aff3416b6cd9cc6ac825ab68349096ff35eb`
- Upstream version: `1.3.2` (`package.json`)
- Release comparison: the imported skill files are unchanged from the `v1.3.2` release (annotated tag; commit `d1478fcb140db0b93c0c8df17bcfd311844749d0`), although upstream `main` was later than that tag at selection.
- Upstream path: `skills/engineering/codebase-design`
- Author: Matt Pocock
- License: MIT (the upstream `LICENSE` is retained beside this record)
- Import date: 2026-12-21

## Imported content

The import contains the upstream skill root's `SKILL.md`, `DEEPENING.md`, and `DESIGN-IT-TWICE.md`, plus a verbatim copy of the repository-level MIT `LICENSE`. The upstream host adapter `agents/openai.yaml`, payment and installation files, the rest of the engineering collection, and repository-level documentation were not imported.

## Local changes

- Rebuilt the frontmatter in USEAI's required format, condensed the description to one sentence, recorded the upstream version and commit in metadata, and added `Related skills`.
- Added a short USEAI scope paragraph to `SKILL.md`: repository conventions and the accepted contract take priority, and the named USEAI skills own implementation, testing, delivery, and migration. The design vocabulary and principles were retained.
- Added an optional-use guard to `DESIGN-IT-TWICE.md`: use the parallel exercise only with user acceptance, and do not claim independent review when fresh sub-agents are unavailable. The exercise and attribution to Ousterhout were retained.
- Updated `DEEPENING.md` to defer testing choices to `testing-strategy`, prefer a real boundary or contract test for external services where practical, and keep old tests until equivalent interface-level coverage preserves each distinct regression case. Removed its unconditional instruction to delete shallow-module tests and its default-mock wording.
- Left `LICENSE` unchanged. All text files use LF line endings.

See the repository-level `THIRD_PARTY_NOTICES.md` for the collection attribution.
