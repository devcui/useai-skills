# Source and maintenance record

`music-listening` is original USEAI code and guidance, first written on 2026-12-20, licensed under the repository's Apache-2.0 license. No upstream skill text or Python code was copied into this folder. It calls independently installed open-source libraries at run time.

## Upstream libraries

| Project | Stars at selection | License | Role | Version tested | Used for |
| --- | ---: | --- | --- | --- | --- |
| [librosa/librosa](https://github.com/librosa/librosa) | 10,000 | ISC | primary signal-analysis library | 1.0.1 | loading, STFT, RMS, spectral features, MFCC, chroma, onset, beat, HPSS, key/chord estimates, optional pYIN |
| [soundfile](https://github.com/bastibe/python-soundfile) | small focused binding | BSD-3-Clause | audio I/O binding over libsndfile | 0.14.0 | loading/decoding supported audio |
| [numpy/numpy](https://github.com/numpy/numpy) | widely used numerical foundation | BSD-3-Clause | array and math operations | 2.5.5 | all numeric work |
| [scipy/scipy](https://github.com/scipy/scipy) | widely used scientific foundation | BSD-3-Clause | scientific dependency/signal helpers | 1.18.1 | transitive support for librosa |

Those star counts are contextual at selection time, not quality claims. `librosa` is the principal star-rich, mature, local, non-generative backend. The script does not download or bundle model weights. Optional melody analysis uses librosa's deterministic pYIN implementation, not an audio-language model.

The libraries are **not bundled**. Their licenses and transitive dependencies apply to local installations; consult the installed package metadata. USEAI does not distribute these packages or binaries, but a standard pip install brings BSD/LGPL native components too (for example soundfile wheels include libsndfile and codec components, and soxr uses LGPL-2.1-or-later). Review installed package metadata before redistribution. Versions in `requirements.txt` are the tested Python 3.12 direct set; the generated report also records the tested transitive numba and scikit-learn versions. The newest librosa release at check time (`1.1.0`) declared Python >=3.13 and was therefore not used in this Python 3.12 runtime.

`requirements.lock.txt` is the complete `pip freeze` from the verified Python 3.12.14 Windows runtime. Key transitive versions include numba 0.68.1, llvmlite 0.50.0, scikit-learn 1.10.0, joblib 1.6.0, and soxr 1.2.0. The lock is an evidence record, not a claim that every transitive wheel is affordably licensed for redistribution; nothing from the environment is committed.

## Local implementation

- `scripts/listen.py` is original code. It exposes a JSON schema (`useai.music-listening.report/v1`) and a CLI with exit codes 0 success, 2 input/usage problem, 3 missing dependency, 1 analysis failure.
- The key estimator correlates the recording's mean CQT chroma with major and minor key-profile rotations. Chord estimates use simple major/minor triad templates. Both are explicitly approximate.
- `--melody` uses monophonic pYIN on the harmonic residual. It is opt-in because dense mixes can mislead.
- `tests/test_listen.py` uses generated, non-copyrighted synthetic recordings to test schema, deterministic estimates, abstention on unsupported signals, RMS/antiphase behavior, optional melody, and error exits. Synthetic checks validate implementation and reporting boundaries, not accuracy on commercial mixed music.

Verification on 2026-12-20: Python 3.12.14, `python -B -m unittest discover` ran 13 tests in about 35 s and passed. The CLI also analyzed the converted `TO MAKE THE END OF BATTLE` MP3 (114.3931 s) in about 9.4 s on this Windows host. Synthetic tests do not establish accuracy on arbitrary music.

## Update procedure

1. Review upstream release notes and license first; pin candidate versions in an isolated environment.
2. Install `requirements.txt`, run the synthetic tests, then compare a report from the previous and candidate versions on the same input.
3. Record the changed package versions, output-schema differences, and any changed algorithm assumptions here. Do not silently compare reports across backend versions.
4. Keep source URLs, versions, date, and local changes together. If a new backend is added, record its repository, version, license, role, and whether its output is measured or model-generated.
