# Source and maintenance record

- Upstream repository: https://github.com/sellemain/galdr
- Distribution: https://pypi.org/project/galdr/
- Tested version: `galdr==0.8.0` (MIT per installed package metadata and PyPI)
- Upstream skill content is separately MIT-0 licensed under `galdr-skill/galdr/SKILL.md`; this folder is original USEAI wrapper guidance, not a verbatim import.
- Stars at selection: about 11 GitHub stars, observed 2026-12-20. This is experimental/young, not a high-star dependency.
- Local install: installed with pip in an isolated local Python 3.12 virtual environment alongside the music-listening runtime (`<venv>/Scripts/galdr.exe` on Windows).

## Verification

On 2026-12-20 the package installed successfully on Windows Python 3.12. A synthetic 4-second 22050 Hz WAV containing a C-major sine triad was analyzed with `galdr listen --name c-major`; CLI exit was 0 and returned timed proxy values. The CLI wrote files under `analysis/` relative to its working directory by default, so guidance requires an explicit `--analysis-dir` outside the source repository. This smoke test does not validate musical accuracy. Upstream skill metadata declares Linux/macOS only; Windows support was observed for this CLI path but is not an upstream guarantee.

## Update procedure

Check the PyPI version, upstream release notes, license, supported Python versions, and command help. Record dependency changes, retry the synthetic smoke test in a separate output directory, then compare a 10–30 second real clip against the prior version before updating the pinned version in `SKILL.md`.
