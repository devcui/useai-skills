# ncmdump source record

This skill bundles the Windows x64 command-line build from [taurusxin/ncmdump](https://github.com/taurusxin/ncmdump), release [v2.0.0](https://github.com/taurusxin/ncmdump/releases/tag/v2.0.0). It was checked on 2026-12-19. This record pins what was verified; the live upstream repository and the installed executable remain authoritative for newer releases.

## Pinned upstream

| Item | Verified value |
| --- | --- |
| Repository | [github.com/taurusxin/ncmdump](https://github.com/taurusxin/ncmdump) |
| Latest stable release reported by GitHub on 2026-12-19 | [v2.0.0](https://github.com/taurusxin/ncmdump/releases/tag/v2.0.0), published 2026-12-14T08:47:07Z |
| Annotated tag object | `f9cdd6eee1d882afecf68f73d97e2b7a9ec4ac23` |
| Tag target commit | [`947892db72ba46d6e0f75927b2ac1ce0f4e63ab5`](https://github.com/taurusxin/ncmdump/commit/947892db72ba46d6e0f75927b2ac1ce0f4e63ab5), committed 2026-12-14 |
| Documentation | [README.md at v2.0.0](https://github.com/taurusxin/ncmdump/blob/v2.0.0/README.md) |
| Release notes | [docs/releases/v2.0.0.md](https://github.com/taurusxin/ncmdump/blob/v2.0.0/docs/releases/v2.0.0.md) |
| CLI source used for option and result behavior | [src/cli/main.cpp at v2.0.0](https://github.com/taurusxin/ncmdump/blob/v2.0.0/src/cli/main.cpp) |
| Output suffix and transaction behavior | [src/core/converter.cpp at v2.0.0](https://github.com/taurusxin/ncmdump/blob/v2.0.0/src/core/converter.cpp) |
| Format detection | [src/core/reader.cpp at v2.0.0](https://github.com/taurusxin/ncmdump/blob/v2.0.0/src/core/reader.cpp) |
| Release asset used | [ncmdump-cli-2.0.0-windows-x64.zip](https://github.com/taurusxin/ncmdump/releases/download/v2.0.0/ncmdump-cli-2.0.0-windows-x64.zip) |
| Release metadata | [GitHub release v2.0.0](https://api.github.com/repos/taurusxin/ncmdump/releases/tags/v2.0.0) |
| Update entry point | [Latest release](https://github.com/taurusxin/ncmdump/releases/latest) |

## Release asset identity

The downloaded archive had SHA-256 `46070b537a6a159e11af42fa04edd1a325078a353befbe08aee9810003e92752`. That matches the `digest` reported by GitHub for release asset `ncmdump-cli-2.0.0-windows-x64.zip`.

The files below were copied without alteration from that archive. Their paths differ from the archive only by placing them below this skill's `scripts/` directory.

| Local file | SHA-256 | Source |
| --- | --- | --- |
| [`scripts/ncmdump.exe`](scripts/ncmdump.exe) | `765dc674b34dcdb813b47cbc433cfce67796e760f9df7544b403557553abe4da` | `ncmdump.exe` in the release archive |
| [`scripts/LICENSE.txt`](scripts/LICENSE.txt) | `42fda295e6f0a14b4c26746c670472ef6f714b92594332dab89d2d4339009130` | `LICENSE.txt` in the release archive |
| [`scripts/licenses/cxxopts.txt`](scripts/licenses/cxxopts.txt) | `aa324fbe633a96546bebca975fbbab65caa175894bd00cfa13d7335e7363400c` | `licenses/cxxopts.txt` |
| [`scripts/licenses/nlohmann-json.txt`](scripts/licenses/nlohmann-json.txt) | `46a65cffd1ea955132d95a8dd921640714a8d6b537d2e4e482d31145ae95b603` | `licenses/nlohmann-json.txt` |
| [`scripts/licenses/taglib.txt`](scripts/licenses/taglib.txt) | `dc626520dcd53a22f727af3ee42c770e56c97a64fe3adb063799d8ab032fe551` | `licenses/taglib.txt` |
| [`scripts/licenses/utfcpp.txt`](scripts/licenses/utfcpp.txt) | `c9bff75738922193e67fa726fa225535870d2aa1059f91452c411736284ad566` | `licenses/utfcpp.txt` |
| [`scripts/licenses/zlib.txt`](scripts/licenses/zlib.txt) | `845efc77857d485d91fb3e0b884aaa929368c717ae8186b66fe1ed2495753243` | `licenses/zlib.txt` |

The archive also contains `libncmdump.dll` (SHA-256 `47819d9891a70e1f0351b60c44559588a5d8d276bc30b504b82ce14b54c37bd4`). It is intentionally not bundled: the upstream README's dynamic-library section says both Windows EXEs run without it, and this skill invokes only the CLI. The executable was run in an isolated directory without that DLL and printed `ncmdump version 2.0.0` with exit code 0.

The archive's `LICENSE.txt` is the MIT text and is retained verbatim, including its placeholder copyright line. The five dependency license texts shipped with the release are retained verbatim as well. No upstream code or binary was modified. `SKILL.md`, this `SOURCE.md`, and the catalog entries are local integration guidance rather than upstream documentation. The repository-wide attribution is in [THIRD_PARTY_NOTICES.md](https://github.com/devcui/useai-skills/blob/main/THIRD_PARTY_NOTICES.md).

## Behavior checked for this version

- `ncmdump.exe --help` lists `-h`, `-d`, `-r`, `-o`, `-v`, and `-m`; `--version` prints `ncmdump version 2.0.0`. The upstream [CLI tests](https://github.com/taurusxin/ncmdump/blob/v2.0.0/tests/cli.cmake) cover invalid arguments, recursive conversion, lowercase-extension filtering, and a per-file exception followed by process exit 0.
- The reader detects `fLaC`, `ID3`, or an MPEG frame sync after decrypting the first four audio bytes. The converter replaces the source suffix with `.mp3` for MPEG and `.flac` for FLAC; there is no transcode step. See [reader.cpp](https://github.com/taurusxin/ncmdump/blob/v2.0.0/src/core/reader.cpp) and [converter.cpp](https://github.com/taurusxin/ncmdump/blob/v2.0.0/src/core/converter.cpp).
- The v2.0.0 [README](https://github.com/taurusxin/ncmdump/blob/v2.0.0/README.md) documents that missing metadata or cover produces a warning, `-m` still deletes a successfully written source, output replacement uses a temporary file first, and per-file failures can still leave the process exit code at 0.
- A real export of the upstream test fixture produced a nonempty `.flac`; a synthetic NCM carrying an MP3 stream produced a nonempty `.mp3`. `ffprobe` recognized both containers, the FLAC reported a four-second duration, and both carried the fixture's title, artist, and album tags. A temporary invalid input printed `[Exception] Not netease protected file` and still exited 0. The `-m` behavior was observed only on a disposable copy. The optional FFmpeg transcode was checked separately with `ffprobe`; FFmpeg is not bundled.

## Update checklist

1. Open the [latest stable release](https://github.com/taurusxin/ncmdump/releases/latest) and its tag on GitHub. Record the release tag, publication date, annotated tag object if present, and peeled commit. Read the release notes and compare the pinned README, CLI help, and CLI source with the new tag. Do not assume old flags, exit codes, suffixes, or overwrite behavior survived.
2. Download the official `ncmdump-cli-<version>-windows-x64.zip` asset from that release. Compare its SHA-256 with the release's `SHA256SUMS` asset or the GitHub release API `digest` field. Extract it into a clean directory and inspect the file list, license texts, and whether the CLI now needs a DLL. Never download the executable from an unofficial mirror.
3. Run the new executable from a clean directory with only its required files. Check `--version` and `--help`; use authorized copies or synthetic fixtures to test one file, several files, a nonrecursive folder, a recursive folder, Unicode paths, a missing-metadata warning, a corrupt input, and both MP3 and FLAC outputs. On disposable copies, also check replacement of an existing target and that `-m` deletes a source after a successful write with metadata warnings. Check exit codes and whether every failure is visible in output. Do not commit test audio from users or upstream copyrighted fixtures.
4. Replace the bundled executable and license files with unmodified copies from the verified archive; remove obsolete files and add any newly required license texts. Update the hashes, archive digest, dates, tag/commit, links, and behavior notes in this file. Update [SKILL.md](SKILL.md) where behavior or wording changed and increment its metadata version. Update the root README and third-party notice when the bundled release changes.
5. From the repository root, run `npm run generate`, `npm run validate`, `npm test`, `npm run build`, and `npm pack --dry-run`. Confirm that the generated `dist/skills/useai-tools/references/ncm-to-mp3/scripts/ncmdump.exe` and license files are present and that the packaged executable still prints the new version. Report checks actually run and any missing platform or real-file coverage.
