# Third-party notices

Links to local files below are relative to the source repository. In the published npm package, the same files are under `dist/skills/`.

## ncmdump

The `ncm-to-mp3` skill under `skills/tools/ncm-to-mp3/` bundles the unmodified Windows x64 CLI executable and license texts from [taurusxin/ncmdump](https://github.com/taurusxin/ncmdump) release [`v2.0.0`](https://github.com/taurusxin/ncmdump/releases/tag/v2.0.0), annotated tag `f9cdd6eee1d882afecf68f73d97e2b7a9ec4ac23`, commit `947892db72ba46d6e0f75927b2ac1ce0f4e63ab5`. It is not adapted from an upstream agent skill: [`SKILL.md`](skills/tools/ncm-to-mp3/SKILL.md) and [`SOURCE.md`](skills/tools/ncm-to-mp3/SOURCE.md) are local usage and provenance documentation.

The bundled executable is `scripts/ncmdump.exe` from the official `ncmdump-cli-2.0.0-windows-x64.zip` asset (archive SHA-256 `46070b537a6a159e11af42fa04edd1a325078a353befbe08aee9810003e92752`). The upstream MIT [`LICENSE.txt`](skills/tools/ncm-to-mp3/scripts/LICENSE.txt) and the five dependency texts for cxxopts, nlohmann-json, TagLib, utfcpp, and zlib are retained verbatim under `scripts/licenses/`. The archive's `libncmdump.dll` is excluded because upstream states that the CLI does not need it. No binary bytes were modified. Per-file SHA-256 values, pinned source references, behavioral observations, and the update procedure are recorded in [`SOURCE.md`](skills/tools/ncm-to-mp3/SOURCE.md).

## awesome-gamedev-agent-skills

The 83 game-development skills under `skills/game-dev/` are adapted from the [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) repository, release `v3.0.1` (commit `3c9662a0a9b2a20ca064035571e51d5fc990e569`). That collection is licensed under the Apache License 2.0, and its license text is retained verbatim at [`skills/game-dev/routing/router/LICENSE`](skills/game-dev/routing/router/LICENSE). This repository's [LICENSE](LICENSE) is also Apache License 2.0; its wording and formatting differ from the upstream copy.

This repository makes these changes for the local catalog: it converts each upstream `SKILL.md` frontmatter description into the required single-line JSON string form, adds `metadata` fields for attribution, license, source, and version, turns the upstream genre `Related:` paragraphs and the Ebitengine composition heading into `Related skills` sections, and adds `Related skills` sections to the router, `game-loop`, `game-visuals`, and `web-game-playtest`. It moves the upstream `router/` folder to `skills/game-dev/routing/router/`, rewrites router reference paths from the upstream repository layout to the local `skills/game-dev/` layout, and normalizes imported Markdown line endings to LF. It also fixes a feature-template link syntax and makes the Ebitengine starter generator write LF Go files. The upstream category READMEs and non-skill repository files are not bundled; the upstream `LICENSE` is retained alongside the imported skills.

The upstream `NOTICE` is reproduced below.

> awesome-gamedev-agent-skills
> Copyright 2026 Abhishek Barali and the awesome-gamedev-agent-skills contributors
>
> This product is licensed under the Apache License, Version 2.0 (see LICENSE).
>
> All skills in this repository are original works. They were authored from primary
> documentation (engine and framework docs, language references, and platform
> specifications). Third-party sources and other skill collections were studied for
> general patterns only; no text or code was copied from them.
>
> Game engine, framework, and platform names referenced in this repository
> (including but not limited to Godot, Unity, Unreal Engine, Phaser, PixiJS,
> three.js, Babylon.js, Bevy, GameMaker, LÖVE, and MonoGame) are trademarks of
> their respective owners and are used for identification and descriptive purposes
> only. Their use does not imply any affiliation with or endorsement by those owners.

## music-skill

The locally named `composition-studio` skill under `skills/music/composition-studio/` is adapted from the [owoevan-dev/music-skill](https://github.com/owoevan-dev/music-skill) repository at commit `f0119d180b793308b0fe7889d11791c54cd4b243` (version 0.16.1, as declared by the upstream `SKILL.md`). The import contains all 228 files from upstream `skills/music-production/` and copies the upstream repository-level `THIRD_PARTY.md` to `skills/music/composition-studio/THIRD_PARTY.md`, for 229 files in total. Upstream repository-level documentation, plugin manifests, examples, tests, and CI files are not included. Locally, the skill directory, frontmatter `name`, heading and display name were changed from `music-production` / "Music production" to `composition-studio` / "Composition Studio", and the agent display prompt was updated to use `$composition-studio`; project-format identifiers such as `music-production/v1` in the scripts and data were deliberately kept for compatibility. The provenance copy of upstream `THIRD_PARTY.md` and upstream path mentions inside the imported references were left as upstream text.

The upstream project is licensed under the MIT License, Copyright (c) 2026 music-skill contributors; a verbatim copy is retained at [`skills/music/composition-studio/LICENSE`](skills/music/composition-studio/LICENSE). Per the upstream `SKILL.md` and [`THIRD_PARTY.md`](skills/music/composition-studio/THIRD_PARTY.md), the skill's own code and documentation are MIT-licensed except `scripts/surge_host.py`, `scripts/surgefx_host.py`, and `scripts/vst3_host.py`, which are GPL-3.0-or-later; that license text is retained at [`skills/music/composition-studio/LICENSES/GPL-3.0-or-later.txt`](skills/music/composition-studio/LICENSES/GPL-3.0-or-later.txt). The copied [`THIRD_PARTY.md`](skills/music/composition-studio/THIRD_PARTY.md) records the separate terms for bundled data, notably the SADIE II head-response files under Apache License 2.0 with their [license](skills/music/composition-studio/assets/sadie2-d1/LICENSE.txt), [notice](skills/music/composition-studio/assets/sadie2-d1/NOTICE.txt), and [source-file hashes](skills/music/composition-studio/assets/sadie2-d1/ring72_48k.json), and for external tools, sound banks, datasets, and study material that setup downloads or the guidance cites. Those third-party items retain their own licenses. No listed runtime tools, sound banks, or datasets were downloaded for this import.

Local changes made for the USEAI catalog:

- The `SKILL.md` description was condensed to one 462-character sentence, the top-level `license` and `compatibility` fields were moved into `metadata`, `source` and `source_commit` metadata were added, and a `Related skills` section was appended. The upstream guidance body is otherwise unchanged.
- The copied `THIRD_PARTY.md` has three relative Markdown link destinations adjusted from upstream repository paths to paths relative to its new location. Its text is otherwise unchanged.
- For the repository's English-only rule, `references/setup.md` and `references/soundbank-building.md` replace two non-ASCII glyph examples with Unicode code-point labels and ASCII escape examples; `references/sources.md` translates three Japanese article or paper titles into English and marks them as translated; `references/sources.md` and four occurrences in `references/vocabulary.json` omit the Chinese characters from the Lam (2024) article title. URLs and source attribution are unchanged.
- `references/setup.md` rewords the optional upstream plugin installation note, because the upstream README and plugin manifests are not included in this local copy; copying the skill folder remains the complete local installation route.

All upstream scripts and bundled asset bytes are unchanged. The disclosed vocabulary title edit is the only change to runtime data. The upstream repository's own MIT notice and its detailed third-party credits are preserved in the imported files described above.

## Additional music skills

### music-listening (original USEAI code)

`music-listening` under `skills/music/music-listening/` is original USEAI code and documentation, first written on 2026-12-20. No third-party code or model weights are bundled. It calls independently installed open-source packages at run time: librosa 1.0.1 (ISC), soundfile 0.14.0 (BSD-3-Clause), numpy 2.5.5 (BSD), and scipy 1.18.1 (BSD), with their transitive dependencies. The librosa project had about 10,000 GitHub stars at selection time. Its primary functionality used here is deterministic signal analysis, including optional monophonic pYIN; it is not an audio-language model. Source URLs, roles, versions, and update rules are in [`SOURCE.md`](skills/music/music-listening/SOURCE.md).

### songsee

The `songsee` skill under `skills/music/songsee/` is new USEAI wrapper guidance for [steipete/songsee](https://github.com/steipete/songsee), pinned at commit `e2a30f7deb7a7974053c210b9d2323e465af8c25` (module pseudo-version `v0.1.5-0.20261219015141-e2a30f7deb7a`), about 89 GitHub stars at selection. The upstream project is MIT-licensed, copyright steipete. No upstream source, binary, image, or third-party Go dependency is bundled or relicensed here; the CLI is installed separately under `D:\MusicSkill\.listening-runtime\bin` on this machine. Local verification rendered a synthetic WAV to a PNG. Source metadata and update steps are in [`skills/music/songsee/SOURCE.md`](skills/music/songsee/SOURCE.md).

### galdr

The `galdr` skill under `skills/music/galdr/` is new original USEAI wrapper guidance for [sellemain/galdr](https://github.com/sellemain/galdr), Python package version `0.8.0` (MIT per PyPI and installed metadata), about 11 GitHub stars at selection. The upstream repository also publishes a separately MIT-0-licensed agent skill; this local wrapper is not a verbatim copy. No galdr code, wheel, or dependency is bundled or relicensed here. It was installed in the local listening runtime and its `listen` command returned exit 0 on a synthetic WAV under Windows; upstream metadata declares only Linux/macOS, so this is a local observation and experimental. Update details are in [`skills/music/galdr/SOURCE.md`](skills/music/galdr/SOURCE.md).

### hear-music

The `hear-music` skill under `skills/music/hear-music/` is new USEAI wrapper guidance plus the retained upstream LICENSE for [nekyialabs/hear-music](https://github.com/nekyialabs/hear-music), commit `413f77c5fb462287df6861988b8e1219b06605c0`, package version `0.2.0`, about 13 GitHub stars at selection. The upstream license is the Nekyia Labs Source-Available License: personal, educational, and non-commercial use is allowed, while commercial use requires a separate license. It is not MIT or Apache-2.0. No upstream Python code is bundled; the CLI was installed separately in the local listening runtime. On 2026-12-20 a synthetic WAV was analyzed with exit 0 producing analysis JSON, normalized WAV, spectrogram PNG, and rough MIDI. Its monophonic pitch and key heuristics can mislead on dense or out-of-domain audio, as documented in [`skills/music/hear-music/SOURCE.md`](skills/music/hear-music/SOURCE.md).


### SJY051/music-composition

The `music-composition` skill under `skills/music/music-composition/` is adapted from [SJY051/music-composition](https://github.com/SJY051/music-composition) at commit `07cecf9c8fd15249ea3da311dc9a7c7893ff801f` (upstream version 1.0). The import retains upstream `SKILL.md`, `LICENSE.md`, `references/`, `assets/`, and `scripts/music_theory_sanity_check.py`. It omits upstream development and benchmark material (`README.md`, `README.ko.md`, `benchmarks/`, release notes, roadmaps, maintenance and validation reports, and `.gitignore`). Copyright is by SJY051 and contributors. Under upstream `LICENSE.md`, which is retained verbatim, documentation and skill content are licensed CC BY 4.0 and code is MIT. Locally, frontmatter was rebuilt in USEAI's format with source/commit metadata, the description was condensed, and a `Related skills` section was appended. For the English-only rule, native-script parenthetical glosses and artist-name forms were reduced to the adjacent romanized names, Korean vowel examples were described in English, and four Korean/Japanese search and source entries were translated. No harmony, melody, arrangement, or evaluation rule was intentionally changed. Details are in [`SOURCE.md`](skills/music/music-composition/SOURCE.md).

### Vocaler-AI/music-skills

The `vocaler-music-skills` skill under `skills/music/vocaler-music-skills/` wraps the 32 skill folders from [Vocaler-AI/music-skills](https://github.com/Vocaler-AI/music-skills) at commit `fd7f2ee0611f185178556ea31479ae18be75b48b` (upstream version 1.4.0). Copyright is by Vocaler. The upstream MIT `LICENSE` is retained. Only upstream `skills/` is imported; the website, plugin marketplace metadata, CI configuration, tests, and repository documentation are omitted. Each upstream `SKILL.md` is renamed `GUIDE.md` under `references/upstream/skills/` so the collection registers as one USEAI skill rather than 32; companion references and scripts remain beside their guide. The root `SKILL.md`, `SOURCE.md`, and guide index are new USEAI material. Upstream guide bodies and scripts were not edited. Details are in [`SOURCE.md`](skills/music/vocaler-music-skills/SOURCE.md).

### catsmansion/audio-to-midi

The `audio-to-midi` skill under `skills/music/audio-to-midi/` is adapted from [catsmansion/audio-to-midi](https://github.com/catsmansion/audio-to-midi) at commit `c3d640321b7e1441613c279c1a54d5c27821a2a2`. The upstream MIT `LICENSE` (Copyright (c) 2026 LunaPet) is retained. The import keeps upstream `SKILL.md`, `scripts/transcribe.py`, and `LICENSE`; the Chinese upstream README was replaced locally by an English `SOURCE.md`, and repository metadata is omitted. Local frontmatter is in USEAI's format, gives the source snapshot the placeholder version `0.0.0+snapshot.c3d6403`, adds a caution that mixed-audio transcriptions are estimates, and appends `Related skills`. The imported script was read but not executed; it auto-installs Python dependencies at run time. Details are in [`SOURCE.md`](skills/music/audio-to-midi/SOURCE.md).

### jtydhr88/japanese-composition-skills

The `japanese-composition-skills` skill under `skills/music/japanese-composition-skills/` adapts the eleven English guide folders from [jtydhr88/japanese-composition-skills](https://github.com/jtydhr88/japanese-composition-skills) at commit `fe52df3f31625e911b654060130433f43b620b76`. **No upstream license was declared at this commit.** Its README describes the content as distilled from nine Japanese music-production books, says it is for personal study, and asks readers to support the original publications. Inclusion here follows the repository owner's explicit request; it does not establish that the upstream author, translators, or book authors granted redistribution or commercial-use permission, and this material must not be represented as MIT, Apache-2.0, or otherwise relicensed by USEAI. The import retains the eleven guide folders and their companion Markdown/JSON files under `references/upstream/skills/`, with each upstream `SKILL.md` renamed `GUIDE.md`; the Korean/Chinese-localized READMEs and `.claude-plugin/` manifests are omitted. The root `SKILL.md`, `SOURCE.md`, index, and rights warning are new. Upstream translations contained Japanese-script glosses, titles, artist names, and example phrases; this copy removed those scripts, transliterated notation examples, rewrote damaged tables in the chord-selection and melody references, translated missing musical terms, replaced the modulation glossary with an English summary, and omitted Japanese-English appendix glossaries that could not be recovered accurately. See [`SOURCE.md`](skills/music/japanese-composition-skills/SOURCE.md) for scope and changes.

## agent-sprite-forge

The five skills under `skills/agent-sprite-forge/` are adapted from the [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) repository at commit `7c9266a681eb78b0061fe3a497274b4576acf71a` (version 0.7.0). The import contains all 184 files from upstream `skills/` across `codeart2d`, `generate2dmap`, `generate2dmedia`, `generate2dsprite`, and `video2dsprite`, plus a text-identical copy of the upstream `LICENSE` in each of the five skill directories, for 189 files in total. Upstream repository-level documentation, plugin manifests, tests, tools, shared source modules, requirements files, and showcase assets under `src/` are not included. Keep the five imported skills installed as siblings because their scripts call one another by relative path.

The upstream project is licensed under the MIT License, Copyright (c) 2026 0x0funky. The full license text is retained at [`skills/agent-sprite-forge/generate2dsprite/LICENSE`](skills/agent-sprite-forge/generate2dsprite/LICENSE) and in the other four imported skill directories. The upstream license covers its code and documentation, not generated outputs; those remain subject to the terms of the provider or host tool that produced them.

Local changes made for the USEAI catalog:

- Each imported `SKILL.md` keeps the required `name`, condenses the long upstream `description` to one sentence under 500 characters, moves license and attribution into a `metadata` block (`author`, `version`, `license`, `source`, `source_commit`, and `upstream_path`), and appends a `Related skills` section. The guidance body is otherwise unchanged apart from the modifications listed below.
- For the repository's English-only rule, [`generate2dmap/references/prop-pack-contract.md`](skills/agent-sprite-forge/generate2dmap/references/prop-pack-contract.md) replaces the tree-glyph example label with `U+6A39`; the rule and expected prop name are unchanged.
- `codeart2d/scripts/autotile_build.py` now names the two pip packages directly in its missing-dependency error instead of pointing to the omitted upstream `requirements.txt`, and `generate2dmedia/SKILL.md` states its Python 3.10+ and Pillow prerequisites directly.
- All 189 imported text files were normalized from CRLF to LF line endings. Apart from that normalization and the changes listed above, the imported skill content and license text are unchanged.

The upstream `THIRD_PARTY_NOTICES.md` is reproduced below with its license link and local skill path adapted. It records the optional external pixelfx route; pixelfx is not bundled or installed by this repository, and its own terms and credits continue to apply when a user chooses to run it.

> Agent Sprite Forge is MIT licensed (see [LICENSE](skills/agent-sprite-forge/generate2dsprite/LICENSE)) and bundles no third-party code. One optional route runs an external project that you install yourself.
>
> #### pixelfx
>
> - **Project:** [pixelfx](https://github.com/patch-gg/pixelfx), code-driven pixel-art effects and animations.
> - **Author:** Patch.
> - **License:** MIT. Copyright (c) 2026 Patch; Copyright (c) 2026 Hugo Duprez.
> - **Used by:** `skills/agent-sprite-forge/generate2dsprite/scripts/fx_pixelfx.py`, which lists and renders effects for hibit games. It runs your own checkout (`--pixelfx <dir>` or `PIXELFX_DIR`, from `git clone https://github.com/patch-gg/pixelfx`) with Node.js. No pixelfx code is copied into this repository.
> - **pixelfx's own notice** credits:
>   - Sprite Fusion's open-source pixel-art VFX (https://www.spritefusion.com/pixel-art-vfx), Copyright (c) 2026 Hugo Duprez, MIT License: adapted in pixelfx `src/core/sim.js` and the effects that say so.
>   - Hollow Crown (https://github.com/rehan-remade/hollow-crown), Copyright (c) 2026 rehan-remade, MIT License: adapted in pixelfx `src/core/act.js`.
>   - The Patch Pixel font in pixelfx `gallery/fonts` is Patch's own and is **not** covered by pixelfx's MIT license. The Forge never uses it.
> - **What ships with a render:** every `fx_pixelfx.py render` writes `CREDITS.txt` (pixelfx's full LICENSE and NOTICE.md) and `fx.json` (repository, commit, version, license, copyright lines, effect and options) beside the frames. Keep `CREDITS.txt` with the frames you ship and credit pixelfx in your game's credits.
> - **Disclosure:** rendered effects are code-drawn art by pixelfx, not image-model output; say so when you show or ship them.
