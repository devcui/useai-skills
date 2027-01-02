# Source and maintenance record

- Upstream: https://github.com/nekyialabs/hear-music
- Pinned commit: `413f77c5fb462287df6861988b8e1219b06605c0` (2026-12-09)
- Package version: `0.2.0`
- Stars at selection: about 13 GitHub stars, observed 2026-12-20
- Author: Nekyia Labs
- License: Nekyia Labs Source-Available License; personal, educational, and non-commercial use allowed, commercial use requires a separate license. Full upstream text retained in `LICENSE`.
- Imported: wrapper guidance plus upstream LICENSE. No upstream Python code is copied into the repository.

## Local installation and verification

Downloaded the main-branch source archive from GitHub codeload and installed it with `<venv>/Scripts/python.exe -m pip install <extracted source>` into an isolated local listening runtime. The installed executable is `Scripts\hear-music.exe` (or `bin/hear-music` on POSIX). A synthetic 2-second 440 Hz WAV was analyzed with `analyze --out-dir <temp>`: exit 0 and outputs `analysis.json`, `normalized.wav`, `spectrogram.png`, and `transcription.mid` were produced. This validates local execution, not transcription accuracy. The example also exposed the key estimator calling a pure sine A minor; guidance tells users to ignore such out-of-domain results.

Optional `visualize` needs matplotlib/librosa; those were already present in the runtime after local package install. Check `hear-music doctor`; direct executable invocation works even if the CLI reports the launcher is not on PATH.

## Update procedure

Review upstream license first. Fetch a new pinned commit/version, update the runtime in an isolated environment, run the synthetic smoke test and a real allowed-use clip, compare JSON fields and outputs, then update the pinned metadata here. Do not treat upstream license terms as MIT or Apache-2.0. This import was requested explicitly by the repository owner; downstream distributors must make their own license decision.
