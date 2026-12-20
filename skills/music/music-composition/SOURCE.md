# Source and adaptation record

- Upstream: https://github.com/SJY051/music-composition
- Pinned commit: `07cecf9c8fd15249ea3da311dc9a7c7893ff801f`
- Upstream version: `1.0` (README)
- Author: SJY051 and contributors
- License: documentation and skill content CC BY 4.0; code MIT (see `LICENSE.md`)
- Import date: 2026-12-20

## Imported content

The runtime content is copied from the upstream skill root: `SKILL.md`, `LICENSE.md`, all of `references/` and `assets/`, and `scripts/music_theory_sanity_check.py`.

Not imported: `README.md`, `README.ko.md`, `benchmarks/`, release notes, roadmaps, maintenance notes, validation reports, the package metadata, and `.gitignore`. Those are upstream development or evaluation material rather than the working skill. See the upstream commit for them.

## Local changes

- Rewrote frontmatter in USEAI's required format, condensed the description, added `source`, `source_commit`, and license metadata, and appended a `Related skills` section.
- For the English-only rule, removed native Korean/Chinese/Japanese script where an English or romanized equivalent was already present in `references/fundamentals/prosody-and-language.md`, `references/genres/cpop-and-southeast-asian-pop.md`, `references/genres/korean-traditional.md`, and `references/genres/kpop-jpop.md`.
- Replaced native-only Korean vowel, artist, institution, and search-example text in those files, `references/source-bibliography.md`, and `assets/web-search-cheatsheet.md` with English or romanized equivalents.
- No music-theory rule, arrangement rule, genre guidance, or reference link was intentionally changed.

The CC BY 4.0 attribution for the documentation and skill content is retained in `LICENSE.md` and the repository-level third-party notice.
