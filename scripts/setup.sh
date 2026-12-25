#!/usr/bin/env bash
set -euo pipefail

# Ensure ffmpeg and Noto Sans Bengali fonts are installed
if ! command -v ffmpeg >/dev/null 2>&1 || ! fc-list :lang=bn family 2>/dev/null | grep -qi "Noto Sans Bengali"; then
  echo "[setup] Installing ffmpeg and fonts-noto-core (for Bangla text rendering)..."
  sudo apt-get update -qq
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ffmpeg fonts-noto-core
  fc-cache -f >/dev/null 2>&1 || true
fi

# Ensure edge-tts is installed for optional Bangla voiceovers (bn-BD-NabanitaNeural)
if ! command -v edge-tts >/dev/null 2>&1; then
  echo "[setup] Installing edge-tts for optional Bangla voiceovers..."
  pip3 install -q edge-tts
fi

# Verify Node.js and Chrome/Chromium availability
node -v
if ! command -v google-chrome >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1 && ! command -v chromium-browser >/dev/null 2>&1; then
  echo "[setup] Warning: Chrome/Chromium not found on PATH."
fi

# Ensure explainroo is cached and fetch local voice runtime + Kokoro/Whisper models (~860 MB once)
echo "[setup] Running explainroo doctor --fetch..."
npx --yes explainroo doctor --fetch

echo "[setup] explainroo-studio environment is ready (Kokoro + edge-tts bn-BD-NabanitaNeural)."
