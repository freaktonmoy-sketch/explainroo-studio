# Explainroo Video Studio

Persistent workspace and skill configuration for generating narrated, animated explainer videos (MP4 with voiceover, music, sound effects, subtitles, chapters, and cover image) using [explainroo](https://github.com/vincentsch/explainroo).

## How to Use

In any conversation attached to this project, just provide a topic—for example:

> Create a 60-second explainer video about how DNS works.

Or specifically ask for Bangla with a female or male voice:

> Create a 30-second Bangla explainer video about fitntry with a female voice.

## Defaults & Language Rules

- **No watermark:** Every video always sets `"watermark": false` in `video.json`.
- **English & other `explainroo`-supported languages (`es`, `fr`, `it`, `pt-br`, `hi`, `ja`, `zh`):** Uses **Kokoro** locally with Whisper word timing, generated background music, and sound effects (free, no API key required).
- **Bangla (when explicitly requested):** Uses local **`indic-tiny-tts-bengali`** (`sulabhkatiyar/indic-tiny-tts-bengali`, CPU ONNX Runtime, **no API key or internet needed at runtime**) with built-in **`female`** and **`male`** voices (`scripts/bangla-tts.py`, based on [`bangla-tts-benchmark`](https://github.com/freaktonmoy-sketch/bangla-tts-benchmark)), crisp **`Noto Sans Bengali`** typography, and `ffmpeg` ducking/normalization + Bangla subtitles (`scripts/mux-bangla.py`).
- **Delivery:** Finished MP4s, cover images, and subtitles are saved under `videos/<slug>/renders/` and pushed to GitHub with a download card in chat.

## What's Stored Here

- `.agents/skills/explainroo/SKILL.md` — Agent skill instructions (no-watermark rule, Kokoro default, local Bangla `indic-tiny-tts-bengali` [`female`/`male`] workflow, and GitHub MP4 delivery)
- `.agents/environment.json` — Runs `bash scripts/setup.sh` automatically on new remote VMs attached to this project
- `scripts/setup.sh` — Idempotent installer for `ffmpeg`, `fonts-noto-core` (`Noto Sans Bengali`), `indic-tiny-tts-bengali` (isolated `.venv` + model under `~/.cache/indic-tiny-tts-bengali`), and `npx --yes explainroo doctor --fetch`
- `scripts/bangla-tts.py` — Synthesizes local Bangla voiceover WAVs (`female` or `male`), per-scene SRTs, and `timings.json` using `indic-tiny-tts-bengali`
- `scripts/mux-bangla.py` — Aligns Bangla voiceover clips to `build/timeline.json`, pads audio to full video length, ducks background music/SFX, normalizes to `-14 LUFS` (`48 kHz` stereo AAC), and merges `.srt`/`.vtt` subtitles
- `videos/` — Generated video projects (`out/`, `build/`, and `cache/` folders are gitignored; final deliverables go in `videos/<slug>/renders/`)

## Local Setup

```bash
bash scripts/setup.sh
npx --yes explainroo doctor
```
