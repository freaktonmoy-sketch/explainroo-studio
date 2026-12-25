#!/usr/bin/env python3
"""Mux per-scene Bangla indic-tiny-tts-bengali narration onto an explainroo-rendered MP4.

Aligns each scene clip to its start time in build/timeline.json (plus optional lead seconds),
ducks the video's existing music/SFX track underneath the narration, normalizes loudness
to -14 LUFS / -1.5 dBTP, and merges per-scene SRT files into combined .srt and .vtt files.

Usage:
  python3 scripts/mux-bangla.py \
    --project videos/<slug> \
    --timings videos/<slug>/assets/bn-voice/timings.json \
    --out videos/<slug>/out/video-bn.mp4 \
    [--lead 0.35] [--bg-volume 0.35]
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path


def parse_srt_time(s: str) -> float:
    h, m, rest = s.split(":")
    sec, ms = rest.replace(",", ".").split(".")
    return int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000.0


def format_ts(sec: float, vtt: bool = False) -> str:
    ms_total = max(0, int(round(sec * 1000)))
    h, rem = divmod(ms_total, 3600_000)
    m, rem = divmod(rem, 60_000)
    s, ms = divmod(rem, 1000)
    sep = "." if vtt else ","
    return f"{h:02d}:{m:02d}:{s:02d}{sep}{ms:03d}"


def build_combined_subtitles(scenes_meta: list[dict], starts: dict[str, float], lead: float, srt_out: Path, vtt_out: Path) -> None:
    cue_re = re.compile(r"(\d{2}:\d{2}:\d{2},\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2},\d{3})\s*\n(.*?)(?=\n\s*\n|\Z)", re.S)
    entries = []
    for sc in scenes_meta:
        sid = sc["id"]
        offset = starts.get(sid, 0.0) + lead
        srt_path = Path(sc["srt"])
        if not srt_path.exists():
            continue
        raw = srt_path.read_text(encoding="utf-8").strip()
        for m in cue_re.finditer(raw):
            t0 = parse_srt_time(m.group(1)) + offset
            t1 = parse_srt_time(m.group(2)) + offset
            txt = m.group(3).strip()
            if txt:
                entries.append((t0, t1, txt))
    srt_lines = []
    vtt_lines = ["WEBVTT", ""]
    for i, (t0, t1, txt) in enumerate(entries, 1):
        srt_lines.append(f"{i}\n{format_ts(t0)} --> {format_ts(t1)}\n{txt}\n")
        vtt_lines.append(f"{format_ts(t0, vtt=True)} --> {format_ts(t1, vtt=True)}\n{txt}\n")
    srt_out.write_text("\n".join(srt_lines), encoding="utf-8")
    vtt_out.write_text("\n".join(vtt_lines), encoding="utf-8")


def has_audio_stream(video: Path) -> bool:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "a",
            "-show_entries",
            "stream=index",
            "-of",
            "csv=p=0",
            str(video),
        ],
        text=True,
    ).strip()
    return bool(out)


def get_duration(media: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(media),
        ],
        text=True,
    ).strip()
    return float(out)


def main() -> int:
    parser = argparse.ArgumentParser(description="Mux Bangla indic-tiny-tts-bengali narration onto an explainroo MP4")
    parser.add_argument("--project", required=True, help="Path to explainroo project dir (e.g. videos/my-video)")
    parser.add_argument("--timings", required=True, help="Path to timings.json from scripts/bangla-tts.py")
    parser.add_argument("--video", help="Input video MP4 (default: <project>/out/video.mp4)")
    parser.add_argument("--out", required=True, help="Output MP4 path")
    parser.add_argument("--lead", type=float, default=0.35, help="Seconds of lead before speech in each scene")
    parser.add_argument("--bg-volume", type=float, default=0.4, help="Base background music/SFX volume before ducking")
    args = parser.parse_args()

    project = Path(args.project)
    video = Path(args.video) if args.video else project / "out" / "video.mp4"
    out_mp4 = Path(args.out)
    timeline = json.loads((project / "build" / "timeline.json").read_text(encoding="utf-8"))
    timings = json.loads(Path(args.timings).read_text(encoding="utf-8"))

    starts = {s["id"]: float(s["start"]) for s in timeline.get("scenes", [])}
    scenes_meta = timings["scenes"]

    if not video.exists():
        print(f"Error: input video not found: {video}", file=sys.stderr)
        return 1

    vid_dur = get_duration(video)
    inputs = ["-i", str(video)]
    delay_filters = []
    mix_labels = []
    for i, sc in enumerate(scenes_meta, start=1):
        sid = sc["id"]
        if sid not in starts:
            print(f"Warning: scene '{sid}' not found in timeline.json; defaulting offset to 0", file=sys.stderr)
        delay_ms = int(round((starts.get(sid, 0.0) + args.lead) * 1000))
        inputs += ["-i", sc["file"]]
        delay_filters.append(f"[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay={delay_ms}:all=1[vo{i}]")
        mix_labels.append(f"[vo{i}]")

    n = len(mix_labels)
    vo_mix = (
        f"{''.join(mix_labels)}amix=inputs={n}:duration=longest:dropout_transition=0:normalize=0,"
        f"apad=whole_dur={vid_dur:.3f},atrim=0:{vid_dur:.3f}[vo_raw]"
    )
    graph_parts = list(delay_filters) + [vo_mix]

    if has_audio_stream(video):
        graph_parts.append(f"[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={args.bg_volume}[bg]")
        graph_parts.append("[vo_raw]asplit=2[vo_sc][vo_main]")
        graph_parts.append("[bg][vo_sc]sidechaincompress=threshold=0.02:ratio=6:attack=25:release=350[bg_duck]")
        graph_parts.append(
            f"[bg_duck][vo_main]amix=inputs=2:duration=longest:dropout_transition=0:normalize=0,"
            f"atrim=0:{vid_dur:.3f},loudnorm=I=-14:TP=-1.5:LRA=11,"
            f"aformat=sample_rates=48000:channel_layouts=stereo[aout]"
        )
    else:
        graph_parts.append(
            f"[vo_raw]loudnorm=I=-14:TP=-1.5:LRA=11,aformat=sample_rates=48000:channel_layouts=stereo[aout]"
        )

    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        *inputs,
        "-filter_complex",
        ";".join(graph_parts),
        "-map",
        "0:v:0",
        "-map",
        "[aout]",
        "-c:v",
        "copy",
        "-c:a",
        "aac",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-b:a",
        "192k",
        "-t",
        f"{vid_dur:.3f}",
        str(out_mp4),
    ]
    subprocess.check_call(cmd)

    build_combined_subtitles(
        scenes_meta,
        starts,
        args.lead,
        out_mp4.with_suffix(".srt"),
        out_mp4.with_suffix(".vtt"),
    )
    print(f"Wrote {out_mp4}, {out_mp4.with_suffix('.srt')}, {out_mp4.with_suffix('.vtt')}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
