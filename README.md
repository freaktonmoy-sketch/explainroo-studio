# Explainroo Video Studio

Persistent workspace and skill configuration for generating narrated, animated explainer videos (MP4 with voiceover, music, sound effects, subtitles, chapters, and cover image) using [explainroo](https://github.com/vincentsch/explainroo).

## How to Use

In any conversation attached to this project, just provide a topic—for example:

> Create a 60-second explainer video about how DNS works.

The agent will:
1. Scaffold a project under `videos/<slug>/`
2. Write `script.md` (narration) and `scenes.js` (word-synced animated visuals)
3. Synthesize narration locally with **Kokoro** and word timestamps with **Whisper** (free, no API key required)
4. Generate built-in background music & sound effects and render the video via headless Chrome + `ffmpeg`
5. Inspect frames (`still` / `sheet`) and run `check` + `verify`
6. Attach the finished `.mp4` directly to the chat (via project resources) so you can download it

## What's Stored Here

- `.agents/skills/explainroo/SKILL.md` — Agent skill instructions (explainroo CLI workflow + chat MP4 delivery rules)
- `.agents/environment.json` — Runs `bash scripts/setup.sh` automatically on new remote VMs attached to this project
- `scripts/setup.sh` — Idempotent installer for `ffmpeg` and `npx --yes explainroo doctor --fetch` (voice runtime + Kokoro & Whisper models cached in `~/.cache/explainroo`)
- `videos/` — Generated video projects (rendered `out/`, `build/`, and `cache/` folders are gitignored so the repo stays lightweight)

## Local Setup

```bash
bash scripts/setup.sh
npx --yes explainroo doctor
```
