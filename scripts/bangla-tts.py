#!/usr/bin/env python3
"""Generate Bangla voiceover clips locally with indic-tiny-tts-bengali (ONNX Runtime, CPU).

Model: https://huggingface.co/sulabhkatiyar/indic-tiny-tts-bengali
Voices: "female" (default), "male"

Automatically runs inside ~/.cache/indic-tiny-tts-bengali/.venv if called with system python3.

Usage:
  # Single clip (female or male):
  python3 scripts/bangla-tts.py --voice female --text "আপনার বাংলা টেক্সট" --out /tmp/test_f.wav
  python3 scripts/bangla-tts.py --voice male   --text "আপনার বাংলা টেক্সট" --out /tmp/test_m.wav

  # From a JSON manifest of scenes (array of {"id": "...", "text": "..."}):
  python3 scripts/bangla-tts.py --voice female \
    --manifest videos/<slug>/bangla-script.json \
    --out-dir videos/<slug>/assets/bn-voice

Writes one WAV per scene, per-scene SRT subtitles, and timings.json with exact durations
measured via ffprobe.
"""
import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

BASE_DIR = Path(os.environ.get("INDIC_TINY_TTS_HOME", str(Path.home() / ".cache" / "indic-tiny-tts-bengali")))
VENV_PYTHON = BASE_DIR / ".venv" / "bin" / "python"
MODEL_DIR = BASE_DIR / "model"
DEFAULT_VOICE = "female"
VALID_VOICES = ("female", "male")


def maybe_reexec_in_venv() -> None:
    venv_dir = BASE_DIR / ".venv"
    if VENV_PYTHON.exists() and Path(sys.prefix).resolve() != venv_dir.resolve():
        os.execv(str(VENV_PYTHON), [str(VENV_PYTHON), *sys.argv])


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return round(float(out), 3)


def format_srt_ts(sec: float) -> str:
    ms_total = max(0, int(round(sec * 1000)))
    h, rem = divmod(ms_total, 3600_000)
    m, rem = divmod(rem, 60_000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_scene_srt(text: str, duration: float, srt_path: Path) -> None:
    """Split Bangla text by sentence punctuation and apportion durations proportionally."""
    import re

    parts = [p.strip() for p in re.split(r"(?<=[।?!])\s+", text.strip()) if p.strip()]
    if not parts:
        parts = [text.strip()]
    weights = [max(1, len(p)) for p in parts]
    total_w = float(sum(weights))
    cursor = 0.0
    blocks = []
    for idx, (part, w) in enumerate(zip(parts, weights), start=1):
        seg = duration * (w / total_w)
        t0 = cursor
        t1 = duration if idx == len(parts) else min(duration, cursor + seg)
        cursor = t1
        clean = part.rstrip("।").strip()
        blocks.append(f"{idx}\n{format_srt_ts(t0)} --> {format_srt_ts(t1)}\n{clean}\n")
    srt_path.write_text("\n".join(blocks), encoding="utf-8")


def load_tts():
    if not MODEL_DIR.exists():
        print(
            f"Error: indic-tiny-tts-bengali model not found at {MODEL_DIR}. Run 'bash scripts/setup.sh' first.",
            file=sys.stderr,
        )
        sys.exit(1)
    sys.path.insert(0, str(MODEL_DIR))
    from indic_tiny_tts import TinyTTSOnnx

    return TinyTTSOnnx.from_pretrained(str(MODEL_DIR))


def synth_clip(tts, text: str, out_path: Path, voice: str, speed: float, seed: int) -> float:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    wav = tts.synthesize(text, voice=voice, speed=speed, seed=seed)
    if out_path.suffix.lower() == ".mp3":
        tmp_wav = out_path.with_suffix(".tmp.wav")
        tts.save_wav(wav, str(tmp_wav))
        subprocess.check_call(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp_wav), "-c:a", "libmp3lame", "-q:a", "2", str(out_path)]
        )
        tmp_wav.unlink(missing_ok=True)
    else:
        tts.save_wav(wav, str(out_path))
    return probe_duration(out_path)


def main() -> int:
    maybe_reexec_in_venv()
    parser = argparse.ArgumentParser(
        description="Synthesize local Bangla voiceover with indic-tiny-tts-bengali (female/male)"
    )
    parser.add_argument(
        "--voice",
        choices=VALID_VOICES,
        default=DEFAULT_VOICE,
        help=f"Built-in Bangla speaker voice (default: {DEFAULT_VOICE})",
    )
    parser.add_argument("--speed", type=float, default=1.0, help="Speech speed multiplier (>1.0 is faster)")
    parser.add_argument("--seed", type=int, default=0, help="Deterministic RNG seed (default: 0)")
    parser.add_argument("--text", help="Single Bangla text string to synthesize")
    parser.add_argument("--out", help="Output audio path (.wav or .mp3) for --text mode")
    parser.add_argument("--manifest", help="Path to JSON file listing [{'id': '...', 'text': '...'}]")
    parser.add_argument("--out-dir", help="Output directory for --manifest mode")
    args = parser.parse_args()

    if args.text:
        if not args.out:
            print("Error: --out is required with --text", file=sys.stderr)
            return 1
        tts = load_tts()
        out_path = Path(args.out)
        dur = synth_clip(tts, args.text, out_path, args.voice, args.speed, args.seed)
        print(
            json.dumps(
                {
                    "engine": "indic-tiny-tts-bengali",
                    "voice": args.voice,
                    "speed": args.speed,
                    "seed": args.seed,
                    "out": str(out_path),
                    "duration": dur,
                },
                ensure_ascii=False,
            )
        )
        return 0

    if args.manifest:
        if not args.out_dir:
            print("Error: --out-dir is required with --manifest", file=sys.stderr)
            return 1
        manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
        out_dir = Path(args.out_dir)
        out_dir.mkdir(parents=True, exist_ok=True)
        tts = load_tts()
        timings = []
        total = 0.0
        for item in manifest:
            sid = item["id"]
            text = item["text"]
            voice = item.get("voice", args.voice)
            if voice not in VALID_VOICES:
                raise ValueError(f"Scene '{sid}' has invalid voice '{voice}'; choose from {VALID_VOICES}")
            wav_path = out_dir / f"{sid}.wav"
            srt_path = out_dir / f"{sid}.srt"
            dur = synth_clip(tts, text, wav_path, voice, args.speed, args.seed)
            write_scene_srt(text, dur, srt_path)
            timings.append(
                {"id": sid, "voice": voice, "file": str(wav_path), "srt": str(srt_path), "duration": dur, "text": text}
            )
            total += dur
            print(f"[{sid}] ({voice}) {dur:.3f}s -> {wav_path}")
        summary = {
            "engine": "indic-tiny-tts-bengali",
            "model": "sulabhkatiyar/indic-tiny-tts-bengali",
            "voice": args.voice,
            "speed": args.speed,
            "seed": args.seed,
            "totalSpeechSeconds": round(total, 3),
            "scenes": timings,
        }
        (out_dir / "timings.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Wrote {out_dir / 'timings.json'} (total speech: {total:.3f}s)")
        return 0

    parser.print_help()
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
