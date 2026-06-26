#!/usr/bin/env bash
# Offline provisioning: populate each per-project dependency directory from the
# dependencies baked into the image (at $SEED). Designed for the named volumes
# used by docker-compose / the devcontainer, so the host bind-mount does not
# shadow the baked node_modules / vendor.
#
# Idempotent: a directory that already has content is left untouched. Fully
# offline (a copy, not an install). Python needs nothing here - it uses the
# shared venv baked into the image.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EX_ROOT="$(cd "$HERE/.." && pwd)"
SEED="${SEED:-/opt/seed/exercises}"

TS_DIRS=(
  "02-bekende-vs-onbekende-taal/typescript"
  "04-spec-driven-feature"
  "05-fullstack-feature-slice/frontend"
  "07-test-lift-false-confidence"
  "09-sturen-via-guards"
)
PHP_DIRS=(
  "01-ai-als-mentor"
  "02-bekende-vs-onbekende-taal/php"
  "08-refactor-gedragsbehoud"
)

provision() {
  local dir="$1" name="$2"
  local target="$EX_ROOT/$dir/$name"
  local src="$SEED/$dir/$name"

  if [ -d "$target" ] && [ -n "$(ls -A "$target" 2>/dev/null || true)" ]; then
    return 0
  fi
  if [ -d "$src" ]; then
    mkdir -p "$target"
    cp -a "$src/." "$target/"
    echo "  provisioned $dir/$name (offline, uit image-cache)"
  else
    echo "  WAARSCHUWING: geen gebakken deps voor $dir/$name"
  fi
}

echo "Dependencies provisioneren (offline)..."
for d in "${TS_DIRS[@]}"; do provision "$d" node_modules; done
for d in "${PHP_DIRS[@]}"; do provision "$d" vendor; done
echo "Klaar. Python gebruikt de gedeelde venv (geen install nodig)."
