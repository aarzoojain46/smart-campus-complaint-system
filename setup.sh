#!/usr/bin/env bash
cd "$(dirname "$0")" || exit 1
echo "=== Smart Campus Complaint System - Setup ==="

if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  echo "[ERROR] Node.js and npm are required. Install the LTS version from https://nodejs.org"
  exit 1
fi

if ! node -e "const [a,b]=process.versions.node.split('.').map(Number); process.exit(a>22||(a===22&&b>=12)?0:1)"; then
  echo "[ERROR] Node.js 22.12 or newer is required. Your version is $(node -v)"
  exit 1
fi

echo "Installing root, backend and frontend dependencies..."
if npm run setup; then
  echo "[SUCCESS] Setup finished."
else
  echo "[ERROR] Setup failed. Read the messages above, fix the problem and run ./setup.sh again."
  exit 1
fi
