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
