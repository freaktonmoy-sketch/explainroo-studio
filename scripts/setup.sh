#!/usr/bin/env bash
set -euo pipefail

# Ensure ffmpeg is installed (Node.js >=20.11 and Google Chrome are preinstalled on remote VMs)
if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "[setup] Installing ffmpeg..."
  sudo apt-get update -qq
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ffmpeg
fi

# Verify Node.js and Chrome/Chromium availability
node -v
if ! command -v google-chrome >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1 && ! command -v chromium-browser >/dev/null 2>&1; then
  echo "[setup] Warning: Chrome/Chromium not found on PATH."
fi

# Ensure explainroo is cached and fetch local voice runtime + Kokoro/Whisper models (~860 MB once)
echo "[setup] Running explainroo doctor --fetch..."
npx --yes explainroo doctor --fetch

echo "[setup] explainroo-studio environment is ready."
