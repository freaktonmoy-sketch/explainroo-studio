#!/usr/bin/env python3
"""Generate Bangla voiceover clips with edge-tts (default: bn-BD-NabanitaNeural).

Usage:
  # Single test / clip:
  python3 scripts/bangla-tts.py --text "হ্যালো, এটি একটি টেস্ট।" --out /tmp/test.mp3

  # From a JSON manifest of scenes (array of {"id": "...", "text": "..."}):
  python3 scripts/bangla-tts.py --manifest videos/<slug>/bangla-script.json --out-dir videos/<slug>/assets/bn-voice

Writes one MP3 per scene plus timings.json with exact durations in seconds (measured via ffprobe)
and WebVTT subtitle tracks from edge-tts when available.
"""
import argparse
import asyncio
import json
import subprocess
import sys
from pathlib import Path

DEFAULT_VOICE = "bn-BD-NabanitaNeural"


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


async def synth_one(text: str, out_mp3: Path, voice: str, rate: str, out_vtt: Path | None = None, retries: int = 4) -> float:
    import edge_tts

    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    last_err: Exception | None = None
    for attempt in range(1, retries + 1):
        try:
            communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
            if out_vtt is not None:
                submaker = edge_tts.SubMaker()
                with out_mp3.open("wb") as f:
                    async for chunk in communicate.stream():
                        if chunk["type"] == "audio":
                            f.write(chunk["data"])
                        elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
                            submaker.feed(chunk)
                vtt_text = submaker.get_srt()
                out_vtt.write_text(vtt_text, encoding="utf-8")
            else:
                await communicate.save(str(out_mp3))
            return probe_duration(out_mp3)
        except Exception as err:
            last_err = err
            if out_mp3.exists():
                out_mp3.unlink(missing_ok=True)
            if attempt < retries:
                await asyncio.sleep(1.5 * attempt)
    assert last_err is not None
    raise last_err


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize Bangla voiceover using edge-tts")
    parser.add_argument("--voice", default=DEFAULT_VOICE, help=f"edge-tts voice (default: {DEFAULT_VOICE})")
    parser.add_argument("--rate", default="+0%", help="Speech rate adjustment, e.g. +0%%, +10%%, -5%%")
    parser.add_argument("--text", help="Single Bangla text string to synthesize")
    parser.add_argument("--out", help="Output MP3 path for --text mode")
    parser.add_argument("--manifest", help="Path to JSON file listing [{'id': '...', 'text': '...'}]")
    parser.add_argument("--out-dir", help="Output directory for --manifest mode")
    args = parser.parse_args()

    if args.text:
        if not args.out:
            print("Error: --out is required with --text", file=sys.stderr)
            return 1
        out_mp3 = Path(args.out)
        dur = asyncio.run(synth_one(args.text, out_mp3, args.voice, args.rate))
        print(json.dumps({"voice": args.voice, "out": str(out_mp3), "duration": dur}, ensure_ascii=False))
        return 0

    if args.manifest:
        if not args.out_dir:
            print("Error: --out-dir is required with --manifest", file=sys.stderr)
            return 1
        manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
        out_dir = Path(args.out_dir)
        out_dir.mkdir(parents=True, exist_ok=True)
        timings = []
        total = 0.0
        for item in manifest:
            sid = item["id"]
            text = item["text"]
            mp3 = out_dir / f"{sid}.mp3"
            srt = out_dir / f"{sid}.srt"
            dur = asyncio.run(synth_one(text, mp3, args.voice, args.rate, out_vtt=srt))
            timings.append({"id": sid, "file": str(mp3), "srt": str(srt), "duration": dur, "text": text})
            total += dur
            print(f"[{sid}] {dur:.3f}s -> {mp3}")
        summary = {"voice": args.voice, "rate": args.rate, "totalSpeechSeconds": round(total, 3), "scenes": timings}
        (out_dir / "timings.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Wrote {out_dir / 'timings.json'} (total speech: {total:.3f}s)")
        return 0

    parser.print_help()
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
