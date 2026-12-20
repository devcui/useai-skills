"""Synthetic, offline smoke tests for music-listening. Run with python -m unittest."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import numpy as np
import soundfile as sf

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "listen.py"
SR = 22050


def run_cli(*args):
    return subprocess.run(
        [sys.executable, str(SCRIPT), *map(str, args)],
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=120,
    )


def tone(frequency, seconds, amplitude=0.2):
    t = np.arange(int(SR * seconds)) / SR
    return amplitude * np.sin(2 * np.pi * frequency * t)


class ListeningTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory(prefix="music-listening-test-")
        cls.root = Path(cls.temp.name)

        # Clean, synthetic C-major triad with a short percussive click every 0.5 s.
        seconds = 6.0
        t = np.arange(int(SR * seconds)) / SR
        chord = (
            0.10 * np.sin(2 * np.pi * 261.6256 * t)
            + 0.10 * np.sin(2 * np.pi * 329.6276 * t)
            + 0.10 * np.sin(2 * np.pi * 392.0 * t)
        )
        clicks = np.zeros_like(t)
        for start in np.arange(0.25, seconds, 0.5):
            i = int(start * SR)
            length = min(int(0.018 * SR), len(clicks) - i)
            clicks[i : i + length] += 0.20 * np.random.default_rng(7).standard_normal(length)
        stereo = np.column_stack([chord + clicks, 0.9 * chord + 0.8 * clicks]).astype(np.float32)
        cls.chord_path = cls.root / "synthetic-c-major.wav"
        sf.write(cls.chord_path, stereo, SR, subtype="FLOAT")

        cls.sine_path = cls.root / "synthetic-sine.wav"
        sf.write(cls.sine_path, tone(440.0, 2.0).astype(np.float32), SR, subtype="FLOAT")

        cls.silence_path = cls.root / "synthetic-silence.wav"
        sf.write(cls.silence_path, np.zeros(SR * 2, dtype=np.float32), SR, subtype="FLOAT")

    @classmethod
    def tearDownClass(cls):
        cls.temp.cleanup()

    def analyze(self, name, path, *extra):
        output = self.root / (name + ".json")
        result = run_cli(path, "-o", output, *extra)
        self.assertEqual(result.returncode, 0, result.stderr)
        return json.loads(output.read_text(encoding="utf-8"))

    def test_report_schema_and_physics(self):
        report = self.analyze("chord", self.chord_path)
        self.assertEqual(report["schema"], "useai.music-listening.report/v1")
        self.assertEqual(len(report["source"]["sha256"]), 64)
        self.assertAlmostEqual(report["source"]["duration_seconds"], 6.0, places=2)
        self.assertEqual(report["source"]["source_channels"], 2)
        self.assertEqual(report["source"]["analysis_sample_rate_hz"], SR)
        self.assertFalse(report["quality"]["possibly_clipped"])
        self.assertEqual(len(report["windows"]), 3)
        self.assertEqual(report["windows"][0]["index"], 0)
        self.assertEqual(report["windows"][-1]["end_seconds"], 6.0)
        self.assertIsNotNone(report["summary"]["loudness"]["overall_rms_dbfs"])
        self.assertIsNotNone(report["summary"]["stereo"]["left_right_correlation"])

    def test_clean_triad_is_detected_but_not_called_probability(self):
        report = self.analyze("triad", self.chord_path)
        self.assertIsNotNone(report["summary"]["estimated_key"])
        self.assertEqual(report["summary"]["estimated_key"]["best"], "C major")
        self.assertIn("estimated_chord", report["windows"][0])
        self.assertEqual(report["windows"][0]["estimated_chord"]["label"], "C major")
        self.assertIn("correlation", report["summary"]["estimated_key"])
        self.assertNotIn("confidence", report["summary"]["estimated_key"])
        self.assertIn("not a probability", report["summary"]["estimated_key"]["method"])

    def test_tempo_is_estimated_and_returns_audition_caution(self):
        report = self.analyze("tempo", self.chord_path)
        tempo = report["summary"]["tempo"]
        self.assertIsNotNone(tempo, report["summary"].get("tempo_abstain_reason"))
        self.assertEqual(tempo["status"], "estimated")
        # The deliberately simple synthetic click-plus-chord fixture estimates 117.45 BPM;
        # this is an estimate smoke check, not a calibrated accuracy benchmark.
        self.assertAlmostEqual(tempo["primary_bpm"], 120.0, delta=3.0)
        self.assertIn("half or double", tempo["warning"])
        self.assertEqual(report["summary"]["onset_analysis"]["status"], "estimated")
        self.assertIsInstance(report["summary"]["onset_analysis"]["count"], int)

    def test_pure_tone_abstains_from_tempo_key_and_chord(self):
        report = self.analyze("sine", self.sine_path)
        self.assertIsNone(report["summary"]["tempo"])
        self.assertEqual(report["summary"]["estimated_key"]["status"], "abstained")
        self.assertEqual(report["summary"]["global_estimated_chord"]["status"], "abstained")
        self.assertEqual(report["windows"][0]["estimated_chord"]["status"], "abstained")
        centroid = report["summary"]["timbre"]["spectral_centroid_hz"]["mean"]
        self.assertAlmostEqual(centroid, 440.0, delta=20.0, msg="STFT peak centroid should be near 440 Hz")

    def test_silence_abstains_and_never_serializes_nonfinite(self):
        report = self.analyze("silence", self.silence_path)
        self.assertIn("insufficient_signal", report["quality"]["flags"])
        self.assertIsNone(report["summary"]["tempo"])
        self.assertEqual(report["summary"]["estimated_key"]["status"], "abstained")
        self.assertIsNone(report["summary"]["loudness"]["overall_rms_dbfs"])
        self.assertTrue(all(window["rms_dbfs"] is None for window in report["windows"]))
        # json.dumps would have allowed NaN by default; parsing the emitted file proves it is valid JSON.
        json.loads(json.dumps(report, allow_nan=False))

    def test_path_does_not_change_estimates(self):
        copy = self.root / "renamed-copy.wav"
        sf.write(copy, sf.read(self.chord_path)[0], SR, subtype="FLOAT")
        first = self.analyze("path-a", self.chord_path)
        second = self.analyze("path-b", copy)
        self.assertEqual(first["summary"]["estimated_key"]["best"], second["summary"]["estimated_key"]["best"])
        self.assertEqual(first["summary"]["tempo"], second["summary"]["tempo"])
        self.assertEqual(len(first["windows"]), len(second["windows"]))

    def test_melody_is_optional_and_abstains_on_silence(self):
        normal = self.analyze("no-melody", self.chord_path)
        self.assertIsNone(normal["summary"]["monophonic_melody"])
        report = self.analyze("melody-silence", self.silence_path, "--melody")
        self.assertEqual(report["summary"]["monophonic_melody"]["status"], "insufficient_signal")
        melody = self.analyze("melody-sine", self.sine_path, "--melody")["summary"]["monophonic_melody"]
        self.assertEqual(melody["status"], "estimated")
        self.assertAlmostEqual(melody["median_midi"], 69.0, delta=1.0)

    def test_noise_like_signal_abstains_from_tempo_and_key(self):
        path = self.root / "seeded-noise.wav"
        noise = np.random.default_rng(123).normal(0.0, 0.1, SR * 6).astype(np.float32)
        sf.write(path, noise, SR, subtype="FLOAT")
        report = self.analyze("noise", path)
        self.assertIsNone(report["summary"]["tempo"])
        self.assertEqual(report["summary"]["estimated_key"]["status"], "abstained")

    def test_antiphase_stereo_keeps_channel_energy(self):
        path = self.root / "antiphase.wav"
        signal = tone(440.0, 2.0).astype(np.float32)
        sf.write(path, np.column_stack([signal, -signal]), SR, subtype="FLOAT")
        report = self.analyze("antiphase", path)
        self.assertNotIn("insufficient_signal", report["quality"]["flags"])
        self.assertIn("stereo_mono_cancellation", report["quality"]["flags"])
        self.assertAlmostEqual(report["summary"]["stereo"]["left_right_correlation"], -1.0, delta=0.01)
        self.assertIsNotNone(report["summary"]["loudness"]["overall_rms_dbfs"])

    def test_output_cannot_overwrite_input_even_with_force(self):
        path = self.root / "protect-input.wav"
        sf.write(path, tone(330.0, 0.5).astype(np.float32), SR, subtype="FLOAT")
        before = path.read_bytes()
        result = run_cli(path, "-o", path, "--force")
        self.assertEqual(result.returncode, 2)
        self.assertEqual(path.read_bytes(), before)

    def test_partially_silent_window_has_sample_rms(self):
        path = self.root / "partial-silence.wav"
        signal = np.zeros(SR * 2, dtype=np.float32)
        signal[: SR // 10] = tone(440.0, 0.1, amplitude=0.5).astype(np.float32)
        sf.write(path, signal, SR, subtype="FLOAT")
        report = self.analyze("partial", path, "--window-seconds", "2")
        expected = 10 * np.log10(np.mean(signal.astype(np.float64) ** 2))
        self.assertIsNotNone(report["windows"][0]["rms_dbfs"])
        self.assertAlmostEqual(report["windows"][0]["rms_dbfs"], expected, delta=0.05)

    def test_existing_output_requires_force(self):
        target = self.root / "exists.json"
        target.write_text("sentinel", encoding="utf-8")
        result = run_cli(self.chord_path, "-o", target)
        self.assertEqual(result.returncode, 2)
        self.assertEqual(target.read_text(encoding="utf-8"), "sentinel")
        result = run_cli(self.chord_path, "-o", target, "--force")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(target.read_text(encoding="utf-8"))["schema"], "useai.music-listening.report/v1")

    def test_bad_inputs_and_bad_window(self):
        missing = self.root / "missing.wav"
        self.assertEqual(run_cli(missing).returncode, 2)
        invalid = self.root / "not-audio.wav"
        invalid.write_text("not audio", encoding="utf-8")
        self.assertEqual(run_cli(invalid).returncode, 2)
        self.assertEqual(run_cli(self.chord_path, "--window-seconds", "0").returncode, 2)


if __name__ == "__main__":
    unittest.main()
