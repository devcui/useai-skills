# Source and adaptation record

- Upstream: https://github.com/catsmansion/audio-to-midi
- Pinned commit: `c3d640321b7e1441613c279c1a54d5c27821a2a2`
- Upstream version: none tagged; local snapshot label `0.0.0+snapshot.c3d6403`
- Author: LunaPet (upstream MIT copyright holder; repository owner catsmansion)
- License: MIT (see `LICENSE`)
- Import date: 2026-12-20

## Imported content

`SKILL.md`, `LICENSE`, and `scripts/transcribe.py` are copied from the upstream root. The upstream repository also had a short Chinese README; it is not imported and this English record replaces it. No release tag exists upstream, so the local version is a snapshot identifier and must not be treated as an upstream release number.

## Local changes

- Rewrote frontmatter in USEAI's required format with source metadata and a concise English description.
- Added a caution that mixed-audio transcription and analysis are estimates that require review.
- Added a `Related skills` section.
- The upstream script is unchanged. It was inspected but not executed during import. It auto-installs Python packages and may download model weights when run; review dependencies and run it in an isolated environment.

## Capabilities and limits

The skill wraps Basic Pitch and a separate piano-transcription model, with optional Demucs separation. It can produce MIDI, MusicXML, and an analysis JSON with estimated tempo, key, chords, dynamics, spectral values, and instrument hints. It is not an authoritative score transcriber; dense, distorted, reverberant, or layered recordings can produce wrong or missing notes.
