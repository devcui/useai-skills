# Source and maintenance record

- Upstream project: https://github.com/steipete/songsee
- Pinned commit: `e2a30f7deb7a7974053c210b9d2323e465af8c25`
- Upstream module version resolved from the pinned commit: `v0.1.5-0.20261219015141-e2a30f7deb7a` (after the `0.1.4` tag)
- Stars at selection: 89 GitHub stars (observed 2026-12-20)
- Author: steipete
- License: MIT (upstream `LICENSE`)
- Import date: 2026-12-20

## What was imported

This folder contains original USEAI wrapper guidance only. It does not copy or vendor upstream Go source, binaries, or images. The pinned commit was installed locally with `go install github.com/steipete/songsee/cmd/songsee@e2a30f7deb7a7974053c210b9d2323e465af8c25` into `D:\MusicSkill\.listening-runtime\bin`. Upstream code and its third-party dependencies remain under their own licenses; nothing from the Go build is included in the published skill package.

The upstream repository has no `SKILL.md` at this commit; the executable's README and CLI help were the source for this wrapper. Upstream usage: `songsee track.mp3`, `--viz`, `--style`, `-o`, `--format`, `--width`, `--height`, `--window`, `--hop`, `--min-freq`, `--max-freq`, `--start`, and `--duration`.

## Local verification

Native Windows install and `--help` were checked on 2026-12-20. A synthetic 440 Hz WAV rendered `spectrogram,loudness` to a valid 59,120-byte PNG (signature `89 50 4E 47 0D 0A 1A 0A`) at 640x360. This verifies installation and image output only, not musical accuracy or perceptual usefulness.

## Update procedure

1. Read upstream release notes and confirm the MIT license still covers the new revision.
2. Pin a new commit/version, update local install, inspect `--help` and supported modes.
3. Render the same audio with old and new versions using the same palette, dimensions, FFT settings, and time range; record differences.
4. Update this record and the source metadata in `SKILL.md`; do not compare outputs across changed settings as if only the software changed.
