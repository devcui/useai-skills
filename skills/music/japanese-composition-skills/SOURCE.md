# Source and adaptation record

This USEAI skill bundles the eleven English-language guides from the Japanese Composition Skills plugin.

- Upstream: https://github.com/jtydhr88/japanese-composition-skills
- Pinned commit: `fe52df3f31625e911b654060130433f43b620b76`
- Upstream plugin owner: terry
- Upstream license: none declared; there is no LICENSE, COPYING, or NOTICE file at the imported commit
- Import date: 2026-12-20

## Rights status

The upstream README describes the repository as a distillation of nine Japanese music-production textbooks, says it is for personal study, and asks readers to support the original publications. Inclusion of this folder records the repository owner's explicit import request. It does not establish that the upstream author, translators, or book authors licensed redistribution or commercial use. Do not assume this material is open source or relicensable.

## Imported content

The eleven skill folders under upstream `plugins/japanese-composition/skills/` are copied into `references/upstream/skills/`. Each upstream `SKILL.md` is renamed to `GUIDE.md` so the collection is one registered USEAI skill instead of eleven automatically discovered skills. Companion `reference.md`, `progressions-full.md`, `beatmaking-reference.md`, `genre-sounds-reference.md`, and JSON files remain beside their guide. Upstream READMEs, the Chinese README, and the `.claude-plugin/` manifests are not imported.

## Local changes

The root `SKILL.md`, index, usage policy, and rights warning are new English editorial material. Upstream text included Japanese-script annotations, book titles, artist names, and example phrases. To meet the USEAI English-only validator, this copy removed Japanese-script glosses, retained adjacent romanized terms where present, translated notation examples from kana solfège to note letters, and replaced native-script artist and institution names with romanized names. It also rewrites or removes portions where mechanical removal made the original unclear:

- `jp-chord-selection/GUIDE.md`: rebuilt damaged chord, interval, cadence, and terminology tables in English and restored their missing terminology.
- `jp-melody-writing/reference.md`: rebuilt the non-chord-tone, mode, and vocal-register tables without the removed Japanese-only columns.
- `jp-harmony-advanced/GUIDE.md`: replaced missing terminology in headings and prose and omitted the damaged final terminology appendix.
- `jp-composition-basics/reference.md`: omitted the final Japanese-English glossary appendix; retained and repaired the progression and diatonic-chord tables.
- `jp-modulation/GUIDE.md`: replaced the damaged final Japanese-term table with an equivalent English terminology summary.
- `jp-vocal-lyrics-production/GUIDE.md`: summarized the damaged studio-slang table and removed broken example phrases while preserving the surrounding production guidance.
- Other guides: cleaned placeholders and punctuation left by removing native-script examples. Some source-book titles and song-title examples are omitted because the upstream English text only supplied them in Japanese script.

These are substantive local adaptations, not a verbatim upstream import. Numerical parameters were retained unless a table had to be reconstructed from standard music theory; reconstructed tables are the chord and interval tables in `jp-chord-selection/GUIDE.md` and the non-chord-tone, mode, and vocal-register tables in `jp-melody-writing/reference.md`. Verify any production parameter against a current plugin or the original book before relying on it.
