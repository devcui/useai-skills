#!/usr/bin/env python3
"""Turn audio into inspectable, time-aligned musical evidence.

This is deterministic signal analysis, not human listening. The report keeps
direct measurements separate from algorithmic estimates and abstains when the
signal does not support a stable estimate.
"""

from __future__ import annotations

import argparse
import hashlib
import importlib.metadata
import json
import math
import os
import sys
from pathlib import Path

TOOL_VERSION = "1.0.0"
SCHEMA = "useai.music-listening.report/v1"
ANALYSIS_SR = 22050
N_FFT = 2048
HOP_LENGTH = 512
PITCH_CLASSES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
# Krumhansl-Kessler key profiles, used only as a heuristic correlation.
MAJOR_PROFILE = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88]
MINOR_PROFILE = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17]


def rounded(value, digits=4):
    """Return a finite rounded float or None; never serialize NaN/Infinity."""
    if value is None:
        return None
    value = float(value)
    if not math.isfinite(value):
        return None
    result = round(value, digits)
    return 0.0 if result == 0 else result


def percentile_summary(values, digits=4):
    import numpy as np

    values = np.asarray(values, dtype=float)
    values = values[np.isfinite(values)]
    if values.size == 0:
        return None
    p10, p50, p90, p95 = np.percentile(values, [10, 50, 90, 95])
    return {
        "p10": rounded(p10, digits),
        "p50": rounded(p50, digits),
        "p90": rounded(p90, digits),
        "p95": rounded(p95, digits),
    }


def fit_length(values, length):
    import numpy as np

    values = np.asarray(values, dtype=float).reshape(-1)
    if values.size >= length:
        return values[:length]
    if values.size == 0:
        return np.zeros(length, dtype=float)
    return np.pad(values, (0, length - values.size), mode="edge")


def sha256_file(path):
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def active_pitch_classes(chroma_mean):
    import numpy as np

    vector = np.asarray(chroma_mean, dtype=float)
    total = float(vector.sum())
    if total <= 0:
        return [], np.zeros_like(vector)
    normalized = vector / total
    active = [int(i) for i, value in enumerate(normalized) if value >= 0.08]
    return active, normalized


def estimate_key(chroma_mean):
    """Correlate a mean chroma vector with rotated major/minor key profiles."""
    import numpy as np

    active, normalized = active_pitch_classes(chroma_mean)
    if len(active) < 3 or float(normalized.sum()) == 0:
        return None, "insufficient_pitch_class_diversity"
    candidates = []
    for tonic in range(12):
        for mode, profile in (("major", MAJOR_PROFILE), ("minor", MINOR_PROFILE)):
            rotated = np.roll(np.asarray(profile, dtype=float), tonic)
            correlation = float(np.corrcoef(normalized, rotated)[0, 1])
            if math.isfinite(correlation):
                candidates.append(
                    {
                        "label": PITCH_CLASSES[tonic] + " " + mode,
                        "correlation": rounded(correlation),
                    }
                )
    if not candidates:
        return None, "correlation_unavailable"
    candidates.sort(key=lambda item: (-item["correlation"], item["label"]))
    if candidates[0]["correlation"] < 0.6:
        return None, "weak_key_profile_correlation"
    return {
        "best": candidates[0]["label"],
        "correlation": candidates[0]["correlation"],
        "candidates": candidates[:3],
        "status": "estimated",
        "reliability": "uncalibrated heuristic; not a probability",
        "method": "Krumhansl-style chroma profile correlation; not a probability",
    }, None


def chord_scores(chroma_mean):
    import numpy as np

    active, normalized = active_pitch_classes(chroma_mean)
    if len(active) < 3 or float(normalized.sum()) == 0:
        return None, "insufficient_pitch_class_diversity"
    scored = []
    for root in range(12):
        for quality, intervals in (("major", (0, 4, 7)), ("minor", (0, 3, 7))):
            template = np.zeros(12, dtype=float)
            for index, interval in enumerate(intervals):
                template[(root + interval) % 12] = (1.0, 0.85, 0.85)[index]
            template /= np.linalg.norm(template)
            score = float(np.dot(normalized, template))
            scored.append((score, PITCH_CLASSES[root] + " " + quality))
    scored.sort(key=lambda item: (-item[0], item[1]))
    margin = scored[0][0] - scored[1][0]
    if margin < 0.025:
        return {
            "label": None,
            "status": "ambiguous",
            "reason": "top_triad_templates_too_close",
            "score": rounded(scored[0][0]),
            "margin": rounded(margin),
        }, None
    return {
        "label": scored[0][1],
        "status": "estimated",
        "score": rounded(scored[0][0]),
        "margin": rounded(margin),
        "runner_up": scored[1][1],
        "method": "simple major/minor triad template; no sevenths or inversions",
    }, None


def midi_name(midi):
    rounded_midi = int(round(float(midi)))
    return PITCH_CLASSES[rounded_midi % 12] + str(rounded_midi // 12 - 1)


def analyze(path, window_seconds=2.0, include_melody=False):
    try:
        import librosa
        import numpy as np
        import scipy
        import soundfile as sf
    except ImportError as error:
        print(
            "Missing Python dependency: "
            + str(error)
            + "\nInstall the requirements with python -m pip install -r requirements.txt",
            file=sys.stderr,
        )
        raise MissingDependency from error

    if not path.is_file():
        raise InputError("Input file does not exist: " + str(path))
    source_bytes = path.stat().st_size
    if source_bytes == 0:
        raise InputError("Input file is empty: " + str(path))
    digest = sha256_file(path)
    try:
        source_info = sf.info(str(path))
        source_sample_rate = int(source_info.samplerate)
        source_channels = int(source_info.channels)
    except Exception:
        source_sample_rate = None
        source_channels = None

    try:
        audio, sr = librosa.load(str(path), sr=ANALYSIS_SR, mono=False)
        audio = np.asarray(audio, dtype=np.float32)
        if audio.ndim == 1:
            audio = audio.reshape(1, -1)
        channels, _ = audio.shape
        mono = audio.mean(axis=0)
    except Exception as error:
        raise InputError("Could not decode audio: " + str(error)) from error
    if mono.size == 0:
        raise InputError("Decoded audio has no samples")
    duration = len(mono) / sr
    if duration < 0.25:
        raise InputError("Audio is shorter than 0.25 seconds")
    if window_seconds <= 0:
        raise InputError("--window-seconds must be positive")

    channel_power = float(np.mean(np.square(audio, dtype=np.float64)))
    overall_rms = float(np.sqrt(channel_power))
    mono_mix_rms = float(np.sqrt(np.mean(np.square(mono, dtype=np.float64))))
    # Opposite-polarity stereo can have energy in both channels but cancel when
    # averaged to mono. Use one channel for spectral analysis in that case.
    mono_cancellation = channels >= 2 and channel_power >= 1e-12 and mono_mix_rms < 0.1 * overall_rms
    analysis_signal = audio[0].astype(np.float32) if mono_cancellation else mono
    analysis_signal_name = "first_channel_due_to_mono_cancellation" if mono_cancellation else "mono_mix"
    peak = float(np.max(np.abs(audio)))
    insufficient = channel_power < 1e-12
    full_scale_count = int(np.sum(np.abs(audio) >= 0.999))
    possibly_clipped = full_scale_count > 0
    flags = []
    if insufficient:
        flags.append("insufficient_signal")
    if mono_cancellation:
        flags.append("stereo_mono_cancellation")
    if possibly_clipped:
        flags.append("possibly_clipped")

    stft = librosa.stft(analysis_signal, n_fft=N_FFT, hop_length=HOP_LENGTH, center=True)
    magnitude = np.abs(stft)
    n_frames = magnitude.shape[1]
    frame_times = librosa.frames_to_time(np.arange(n_frames), sr=sr, hop_length=HOP_LENGTH)
    rms = fit_length(librosa.feature.rms(y=analysis_signal, frame_length=N_FFT, hop_length=HOP_LENGTH)[0], n_frames)
    rms_db = np.full(n_frames, np.nan, dtype=float)
    active_rms = rms >= 1e-6
    rms_db[active_rms] = 20 * np.log10(rms[active_rms])
    centroid = fit_length(librosa.feature.spectral_centroid(S=magnitude, sr=sr)[0], n_frames)
    bandwidth = fit_length(librosa.feature.spectral_bandwidth(S=magnitude, sr=sr)[0], n_frames)
    rolloff = fit_length(librosa.feature.spectral_rolloff(S=magnitude, sr=sr, roll_percent=0.85)[0], n_frames)
    flatness = fit_length(librosa.feature.spectral_flatness(S=magnitude)[0], n_frames)
    zcr = fit_length(librosa.feature.zero_crossing_rate(analysis_signal, frame_length=N_FFT, hop_length=HOP_LENGTH)[0], n_frames)
    mfcc = librosa.feature.mfcc(y=analysis_signal, sr=sr, n_mfcc=13)
    mfcc = np.vstack([fit_length(row, n_frames) for row in mfcc])
    onset_envelope = fit_length(librosa.onset.onset_strength(y=analysis_signal, sr=sr, hop_length=HOP_LENGTH), n_frames)
    onset_times = librosa.onset.onset_detect(
        onset_envelope=onset_envelope, sr=sr, hop_length=HOP_LENGTH, units="time"
    )
    onset_times = [float(value) for value in onset_times if float(value) <= duration]
    harmonic, percussive = librosa.effects.hpss(analysis_signal, margin=1.0)
    harmonic_energy = float(np.sum(np.square(harmonic, dtype=np.float64)))
    percussive_energy = float(np.sum(np.square(percussive, dtype=np.float64)))
    total_separated = harmonic_energy + percussive_energy
    harmonic_fraction = harmonic_energy / total_separated if total_separated > 0 else None
    percussive_fraction = percussive_energy / total_separated if total_separated > 0 else None
    chroma = librosa.feature.chroma_cqt(y=harmonic, sr=sr, hop_length=HOP_LENGTH)
    chroma = np.vstack([fit_length(row, n_frames) for row in chroma])
    weights = np.where(np.isfinite(rms_db), np.maximum(rms, 0), 0)
    if float(np.sum(weights)) > 0:
        mean_chroma = np.average(chroma, axis=1, weights=weights)
    else:
        mean_chroma = np.zeros(12, dtype=float)

    flatness_mean = float(np.mean(flatness)) if flatness.size else 1.0
    noise_like = flatness_mean > 0.35
    tempo_estimate = None
    beat_times = []
    if not insufficient and not noise_like and len(onset_times) >= 2:
        tempo_raw, beat_frames = librosa.beat.beat_track(
            onset_envelope=onset_envelope, sr=sr, hop_length=HOP_LENGTH
        )
        tempo_value = float(np.atleast_1d(tempo_raw)[0])
        if math.isfinite(tempo_value) and tempo_value > 0 and len(beat_frames) >= 2:
            beat_times = [rounded(value, 3) for value in librosa.frames_to_time(beat_frames, sr=sr, hop_length=HOP_LENGTH)]
            tempo_estimate = {
                "primary_bpm": rounded(tempo_value, 2),
                "octave_alternatives_bpm": sorted({rounded(tempo_value / 2, 2), rounded(tempo_value * 2, 2)}),
                "status": "estimated",
                "reliability": "uncalibrated; no pulse-stability probability reported",
                "warning": "Beat tracking may choose half or double the felt tempo.",
            }

    key_estimate, key_issue = estimate_key(mean_chroma)
    chord_estimate, chord_issue = chord_scores(mean_chroma)
    if insufficient:
        key_estimate, key_issue = None, "insufficient_signal"
        chord_estimate, chord_issue = None, "insufficient_signal"
    elif noise_like:
        key_estimate, key_issue = None, "noise_like_spectrum_no_stable_tonality"
    if chord_estimate is not None:
        chord_estimate["scope"] = "pooled_whole_recording"
        chord_estimate["warning"] = "Pooled chroma over the entire recording; not its chord progression, key changes, or a representative chord."

    def mean_or_none(values):
        finite = np.asarray(values, dtype=float)
        finite = finite[np.isfinite(finite)]
        return rounded(float(np.mean(finite))) if finite.size else None

    def std_or_none(values):
        finite = np.asarray(values, dtype=float)
        finite = finite[np.isfinite(finite)]
        return rounded(float(np.std(finite))) if finite.size else None

    if insufficient:
        loudness = {
            "overall_rms_dbfs": None,
            "sample_peak_dbfs": None,
            "rms_dbfs_percentiles": None,
            "status": "insufficient_signal",
        }
    else:
        p = percentile_summary(rms_db[np.isfinite(rms_db)])
        loudness = {
            "overall_rms_dbfs": rounded(20 * np.log10(overall_rms)),
            "mono_mix_rms_dbfs": rounded(20 * np.log10(max(mono_mix_rms, 1e-12))),
            "sample_peak_dbfs": rounded(20 * np.log10(max(peak, 1e-12))),
            "rms_dbfs_percentiles": p,
            "dynamic_range_p90_minus_p10_db": rounded(p["p90"] - p["p10"]) if p else None,
            "status": "measured_within_decoded_signal",
            "warning": "overall_rms_dbfs is power across actual channels; mono_mix_rms_dbfs is after downmix. RMS decibels are not integrated LUFS or true peak.",
        }

    stereo = {"source_channels": source_channels, "analysis_channels": int(channels)}
    if channels >= 2 and not insufficient:
        left = audio[0].astype(np.float64)
        right = audio[1].astype(np.float64)
        mid = (left + right) / 2
        side = (left - right) / 2
        mid_energy = float(np.sum(np.square(mid)))
        side_energy = float(np.sum(np.square(side)))
        if mid_energy > 0:
            stereo["side_to_mid_energy_db"] = rounded(10 * np.log10(max(side_energy, 1e-20) / mid_energy))
        else:
            stereo["side_to_mid_energy_db"] = None
            stereo["side_to_mid_status"] = "undefined_mid_energy_zero_possible_antiphase"
        denominator = float(np.sqrt(np.sum(left * left) * np.sum(right * right)))
        stereo["left_right_correlation"] = rounded(float(np.sum(left * right) / denominator)) if denominator > 0 else None
    elif channels == 1:
        stereo["status"] = "mono_source"
    else:
        stereo["status"] = "insufficient_signal"

    timbre = {
        "spectral_centroid_hz": {"mean": mean_or_none(centroid), "std": std_or_none(centroid)},
        "spectral_bandwidth_hz": {"mean": mean_or_none(bandwidth), "std": std_or_none(bandwidth)},
        "spectral_rolloff_85pct_hz": {"mean": mean_or_none(rolloff), "std": std_or_none(rolloff)},
        "spectral_flatness": {"mean": mean_or_none(flatness), "std": std_or_none(flatness)},
        "zero_crossing_rate": {"mean": mean_or_none(zcr), "std": std_or_none(zcr)},
        "mfcc_mean": [rounded(value) for value in np.mean(mfcc, axis=1)],
        "mfcc_std": [rounded(value) for value in np.std(mfcc, axis=1)],
        "warning": "Low-level descriptors; not instrument names, mood, or quality ratings.",
    }

    window_rows = []
    number_of_windows = max(1, int(math.ceil(duration / window_seconds)))
    for index in range(number_of_windows):
        start = index * window_seconds
        end = min(duration, start + window_seconds)
        start_sample = min(len(analysis_signal), int(round(start * sr)))
        end_sample = min(len(analysis_signal), int(round(end * sr)))
        segment = analysis_signal[start_sample:end_sample]
        window_sample_power = float(np.mean(np.square(segment, dtype=np.float64))) if segment.size else 0.0
        active = window_sample_power >= 1e-12
        mask = (frame_times >= start) & (frame_times < end)
        if not np.any(mask):
            mask[min(n_frames - 1, max(0, int(round(((start + end) / 2) * sr / HOP_LENGTH))))] = True
        onset_count = sum(1 for value in onset_times if start <= value < end)
        row = {
            "index": index,
            "start_seconds": rounded(start, 3),
            "end_seconds": rounded(end, 3),
            "status": "measured_within_decoded_signal" if active else "insufficient_signal",
            "rms_dbfs": rounded(10 * np.log10(window_sample_power)) if active else None,
            "rms_scope": "all_samples_in_half_open_time_window",
            "onset_count": onset_count,
            "spectral_centroid_hz": rounded(float(np.mean(centroid[mask]))) if active else None,
            "spectral_flatness": rounded(float(np.mean(flatness[mask]))) if active else None,
        }
        if active:
            window_chroma = np.mean(chroma[:, mask], axis=1)
            _, normalized = active_pitch_classes(window_chroma)
            nonzero = [pc for pc in range(12) if normalized[pc] > 0]
            peaks = sorted(nonzero, key=lambda pc: (-float(normalized[pc]), PITCH_CLASSES[pc]))[:3]
            row["chroma_peaks"] = [
                {"pitch_class": PITCH_CLASSES[pc], "relative_weight": rounded(float(normalized[pc]))}
                for pc in peaks
            ]
            chord, reason = chord_scores(window_chroma)
            if chord is not None and chord.get("status") == "estimated":
                row["estimated_chord"] = chord
            else:
                row["estimated_chord"] = chord if chord is not None else {"label": None, "status": "abstained", "reason": reason}
        else:
            row["chroma_peaks"] = []
            row["estimated_chord"] = {"label": None, "status": "abstained", "reason": "insufficient_signal"}
        window_rows.append(row)

    melody = None
    if include_melody:
        if insufficient:
            melody = {"status": "insufficient_signal"}
        else:
            try:
                f0, voiced_flag, voiced_prob = librosa.pyin(
                    harmonic,
                    fmin=float(librosa.note_to_hz("C2")),
                    fmax=float(librosa.note_to_hz("C7")),
                    sr=sr,
                    frame_length=N_FFT,
                    hop_length=HOP_LENGTH,
                )
                valid = np.isfinite(f0) & np.asarray(voiced_flag, dtype=bool)
                if int(np.sum(valid)) < 2:
                    melody = {"status": "insufficient_voiced_frames"}
                else:
                    midi = librosa.hz_to_midi(f0[valid])
                    p05, p50, p95 = np.percentile(midi, [5, 50, 95])
                    melody = {
                        "status": "estimated",
                        "method": "monophonic pYIN on harmonic-separated audio",
                        "voiced_fraction": rounded(float(np.mean(np.asarray(voiced_flag, dtype=bool)))),
                        "mean_voiced_probability": rounded(float(np.mean(np.asarray(voiced_prob, dtype=float)[valid]))),
                        "median_midi": rounded(float(p50)),
                        "median_note": midi_name(p50),
                        "pitch_range_semitones_p05_p95": rounded(float(p95 - p05)),
                        "p05_note": midi_name(p05),
                        "p95_note": midi_name(p95),
                        "warning": "Monophonic estimate; unreliable on chords, dense mixes, drums, and octave ambiguity.",
                    }
            except Exception as error:
                melody = {"status": "failed", "reason": str(error)}

    return {
        "schema": SCHEMA,
        "tool": {"name": "music-listening", "version": TOOL_VERSION, "mode": "local_signal_analysis"},
        "source": {
            "path": str(path),
            "sha256": digest,
            "bytes": source_bytes,
            "duration_seconds": rounded(duration),
            "source_sample_rate_hz": source_sample_rate,
            "source_channels": source_channels,
            "analysis_sample_rate_hz": sr,
            "analysis_channels": int(channels),
            "analysis_signal": analysis_signal_name,
        },
        "engine_versions": {
            "python": sys.version.split()[0],
            "librosa": librosa.__version__,
            "soundfile": sf.__version__,
            "numpy": np.__version__,
            "scipy": scipy.__version__,
            "numba": importlib.metadata.version("numba"),
            "scikit-learn": importlib.metadata.version("scikit-learn"),
        },
        "parameters": {
            "n_fft": N_FFT,
            "hop_length": HOP_LENGTH,
            "window_seconds": window_seconds,
            "melody_enabled": include_melody,
        },
        "evidence_classes": {
            "measured": ["duration", "sample_rate", "channels", "sample energy and RMS in defined scopes", "spectral centroid", "bandwidth", "rolloff", "flatness", "zero-crossing rate", "MFCC", "stereo correlation and side/mid energy"],
            "estimated": ["onset times and counts", "tempo", "beats", "key", "chords", "chroma peak interpretation", "optional monophonic melody"],
            "not_available": ["lyrics", "instrument identity", "mood", "genre", "production quality", "human listening"],
        },
        "quality": {"flags": flags, "possibly_clipped": possibly_clipped, "full_scale_sample_count": full_scale_count},
        "summary": {
            "tempo": tempo_estimate,
            "beat_count": len(beat_times) if tempo_estimate is not None else None,
            "beat_times_seconds": beat_times,
            "onset_analysis": {
                "status": "estimated" if not insufficient else "abstained",
                "reason": None if not insufficient else "insufficient_signal",
                "count": len(onset_times) if not insufficient else None,
                "rate_per_second": rounded(len(onset_times) / duration) if not insufficient else None,
                "times_seconds": [rounded(value, 3) for value in onset_times] if not insufficient else [],
                "warning": "Threshold-based estimates, not verified note attacks.",
            },
            "tempo_abstain_reason": None if tempo_estimate is not None else ("insufficient_signal" if insufficient else "noise_like_or_insufficient_stable_pulse"),
            "estimated_key": key_estimate if key_estimate is not None else {"status": "abstained", "reason": key_issue},
            "global_estimated_chord": chord_estimate if chord_estimate is not None else {"label": None, "status": "abstained", "reason": chord_issue},
            "loudness": loudness,
            "timbre": timbre,
            "harmonic_percussive_balance": {
                "harmonic_energy_fraction": rounded(harmonic_fraction) if harmonic_fraction is not None else None,
                "percussive_energy_fraction": rounded(percussive_fraction) if percussive_fraction is not None else None,
                "warning": "HPSS is a separation heuristic, not instrument stem separation.",
            },
            "stereo": stereo,
            "mean_chroma": {PITCH_CLASSES[i]: rounded(float(value)) for i, value in enumerate(mean_chroma)},
            "monophonic_melody": melody,
        },
        "windows": window_rows,
        "limitations": [
            "Signal-derived estimates are not human listening, ground-truth scores, or quality grades.",
            "Tempo may be half or double the felt tempo; key and triad estimates are approximate.",
            "Chords use only major/minor triad templates and ignore sevenths, extensions, and slash bass.",
            "RMS decibels are not LUFS; spectral descriptors do not identify instruments, genre, or emotion.",
            "Optional melody is monophonic pYIN and unreliable on dense polyphonic mixes.",
            "No lyric transcription, stem separation, instrument recognition, or mood classification is performed.",
            "Use `audio-to-midi` for an editable note/MusicXML attempt and a human listener for perceptual judgments.",
        ],
    }


class InputError(Exception):
    pass


class MissingDependency(Exception):
    pass


def main(argv=None):
    parser = argparse.ArgumentParser(description="Create a local music-listening evidence report from audio.")
    parser.add_argument("input", type=Path, help="audio file in a format supported by the installed libsndfile decoder (tested: WAV; MP3 decoded in local smoke run); convert M4A/AAC separately if unsupported")
    parser.add_argument("-o", "--output", default="-", help="report JSON path, or - for stdout")
    parser.add_argument("--window-seconds", type=float, default=2.0, help="time-slice width in seconds (default: 2)")
    parser.add_argument("--melody", action="store_true", help="also try monophonic pYIN pitch; slower and unreliable on dense mixes")
    parser.add_argument("--force", action="store_true", help="allow replacing an existing output file")
    parser.add_argument("--version", action="version", version="music-listening " + TOOL_VERSION)
    args = parser.parse_args(argv)
    try:
        report = analyze(args.input.expanduser().resolve(), args.window_seconds, args.melody)
        text = json.dumps(report, ensure_ascii=False, indent=2, sort_keys=True, allow_nan=False) + "\n"
        if args.output == "-":
            sys.stdout.buffer.write(text.encode("utf-8"))
            return 0
        destination = Path(args.output).expanduser()
        source = args.input.expanduser().resolve()
        if destination.exists():
            try:
                if os.path.samefile(destination, source):
                    print("Output must not be the input file (including through a link): " + str(destination), file=sys.stderr)
                    return 2
            except OSError:
                pass
        if destination.exists() and not args.force:
            print("Output already exists; choose a new path or pass --force: " + str(destination), file=sys.stderr)
            return 2
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(text, encoding="utf-8", newline="\n")
        print("Wrote " + str(destination), file=sys.stderr)
        return 0
    except MissingDependency:
        return 3
    except InputError as error:
        print("Input error: " + str(error), file=sys.stderr)
        return 2
    except Exception as error:
        print("Analysis failed: " + type(error).__name__ + ": " + str(error), file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
