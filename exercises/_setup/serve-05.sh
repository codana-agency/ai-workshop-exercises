#!/usr/bin/env bash
# Start both halves of exercise 05 (fullstack feature slice) inside the
# container: Flask API on :5000 and the Vite dev server on :5173 (which proxies
# /api to the API). Bind to 0.0.0.0 so the published ports are reachable.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EX_ROOT="$(cd "$HERE/.." && pwd)"
EX05="$EX_ROOT/05-fullstack-feature-slice"

# Ensure the shared Python venv (flask) is on PATH.
[ -d "${VENV:-/opt/venv}/bin" ] && export PATH="${VENV:-/opt/venv}/bin:$PATH"

cleanup() { kill 0 2>/dev/null || true; }
trap cleanup EXIT INT TERM

echo "API starten op http://localhost:5000 ..."
( cd "$EX05/api" && flask --app src/app run --host 0.0.0.0 --port 5000 ) &

echo "Frontend starten op http://localhost:5173 ..."
( cd "$EX05/frontend" && npm run dev -- --host 0.0.0.0 --port 5173 )
