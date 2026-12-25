#!/usr/bin/env bash
set -euo pipefail

# Ensure ffmpeg and Noto Sans Bengali fonts are installed
if ! command -v ffmpeg >/dev/null 2>&1 || ! fc-list :lang=bn family 2>/dev/null | grep -qi "Noto Sans Bengali"; then
  echo "[setup] Installing ffmpeg and fonts-noto-core (for Bangla text rendering)..."
  sudo apt-get update -qq
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ffmpeg fonts-noto-core
  fc-cache -f >/dev/null 2>&1 || true
fi

# Ensure indic-tiny-tts-bengali (local ONNX CPU, female & male voices) is installed
INDIC_BASE="${INDIC_TINY_TTS_HOME:-$HOME/.cache/indic-tiny-tts-bengali}"
if [ ! -x "$INDIC_BASE/.venv/bin/python" ] || [ ! -d "$INDIC_BASE/model/indic_tiny_tts" ]; then
  echo "[setup] Installing indic-tiny-tts-bengali (sulabhkatiyar/indic-tiny-tts-bengali) into $INDIC_BASE..."
  mkdir -p "$INDIC_BASE"
  python3 -m venv "$INDIC_BASE/.venv"
  "$INDIC_BASE/.venv/bin/pip" install -q --upgrade pip huggingface_hub onnxruntime numpy
  "$INDIC_BASE/.venv/bin/python" -c "from huggingface_hub import snapshot_download; snapshot_download('sulabhkatiyar/indic-tiny-tts-bengali', local_dir='$INDIC_BASE/model')"
fi

# Verify Node.js and Chrome/Chromium availability
node -v
if ! command -v google-chrome >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1 && ! command -v chromium-browser >/dev/null 2>&1; then
  echo "[setup] Warning: Chrome/Chromium not found on PATH."
fi

# Ensure explainroo is cached and fetch local voice runtime + Kokoro/Whisper models (~860 MB once)
echo "[setup] Running explainroo doctor --fetch..."
npx --yes explainroo doctor --fetch

echo "[setup] explainroo-studio environment is ready (Kokoro + indic-tiny-tts-bengali [female/male])."
