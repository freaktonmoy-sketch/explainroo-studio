# Explainroo Video Studio

Persistent workspace and skill configuration for generating narrated, animated explainer videos (MP4 with voiceover, music, sound effects, subtitles, chapters, and cover image) using [explainroo](https://github.com/vincentsch/explainroo).

## How to Use

In any conversation attached to this project, just provide a topic—for example:

> Create a 60-second explainer video about how DNS works.

Or specifically ask for Bangla when needed:

> Create a 30-second Bangla explainer video about fitntry.

## Defaults & Language Rules

- **No watermark:** Every video always sets `"watermark": false` in `video.json`.
- **English & other `explainroo`-supported languages (`es`, `fr`, `it`, `pt-br`, `hi`, `ja`, `zh`):** Uses **Kokoro** locally with Whisper word timing, generated background music, and sound effects (free, no API key required).
- **Bangla (when explicitly requested):** Uses **`edge-tts`** with voice **`bn-BD-NabanitaNeural`** (`scripts/bangla-tts.py`), crisp **`Noto Sans Bengali`** typography, and `ffmpeg` ducking/normalization + Bangla subtitles (`scripts/mux-bangla.py`).
- **Delivery:** Finished MP4s, cover images, and subtitles are saved under `videos/<slug>/renders/` and pushed to GitHub with a download card in chat.

## What's Stored Here

- `.agents/skills/explainroo/SKILL.md` — Agent skill instructions (no-watermark rule, Kokoro default, Bangla `bn-BD-NabanitaNeural` workflow, and GitHub MP4 delivery)
- `.agents/environment.json` — Runs `bash scripts/setup.sh` automatically on new remote VMs attached to this project
- `scripts/setup.sh` — Idempotent installer for `ffmpeg`, `fonts-noto-core` (`Noto Sans Bengali`), `edge-tts`, and `npx --yes explainroo doctor --fetch`
- `scripts/bangla-tts.py` — Synthesizes Bangla voiceover MP3s, per-scene SRTs, and `timings.json` using `edge-tts` (`bn-BD-NabanitaNeural`)
- `scripts/mux-bangla.py` — Aligns Bangla voiceover clips to `build/timeline.json`, ducks background music/SFX, normalizes to `-14 LUFS`, and merges `.srt`/`.vtt` subtitles
- `videos/` — Generated video projects (`out/`, `build/`, and `cache/` folders are gitignored; final deliverables go in `videos/<slug>/renders/`)

## Local Setup

```bash
bash scripts/setup.sh
npx --yes explainroo doctor
```
