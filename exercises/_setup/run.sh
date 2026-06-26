#!/usr/bin/env bash
# Run tests or lint for an exercise, regardless of its language. Handles the
# multi-project exercises (02 = ts/python/php, 05 = frontend/api) by running
# every sub-project it finds.
#
# Usage (inside the container): _setup/run.sh <test|lint> <exercise-prefix>
#   _setup/run.sh test 06
#   _setup/run.sh lint 01
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EX_ROOT="$(cd "$HERE/.." && pwd)"

# Ensure the shared Python venv is on PATH (covers login shells that reset it).
[ -d "${VENV:-/opt/venv}/bin" ] && export PATH="${VENV:-/opt/venv}/bin:$PATH"

action="${1:-test}"
ex="${2:-}"

if [ -z "$ex" ]; then
  echo "Gebruik: run.sh <test|lint> <oefening>   (bv. run.sh test 04)" >&2
  exit 2
fi

exdir="$(find "$EX_ROOT" -maxdepth 1 -type d -name "${ex}-*" | head -n1 || true)"
if [ -z "$exdir" ]; then
  echo "Geen oefening gevonden met prefix '${ex}'." >&2
  exit 1
fi

run_project() {
  local d="$1"
  ( cd "$d"
    if [ -f package.json ]; then
      case "$action" in
        test) npm test --silent ;;
        lint) npm run lint --silent ;;
      esac
    elif [ -f composer.json ]; then
      case "$action" in
        test) composer --quiet test ;;
        lint) composer --quiet lint ;;
      esac
    elif [ -f pyproject.toml ] || [ -f pytest.ini ] || [ -f requirements.txt ]; then
      case "$action" in
        test) python -m pytest ;;
        lint) ruff check . ;;
      esac
    else
      echo "  (overgeslagen: geen herkenbaar project in $(basename "$d"))"
    fi
  )
}

# A direct project, or a parent of sub-projects (02, 05).
if [ -f "$exdir/package.json" ] || [ -f "$exdir/composer.json" ] || \
   [ -f "$exdir/pyproject.toml" ] || [ -f "$exdir/pytest.ini" ] || \
   [ -f "$exdir/requirements.txt" ]; then
  echo ">> ${action} :: $(basename "$exdir")"
  run_project "$exdir"
else
  for sub in "$exdir"/*/; do
    [ -d "$sub" ] || continue
    if [ -f "$sub/package.json" ] || [ -f "$sub/composer.json" ] || \
       [ -f "$sub/pyproject.toml" ] || [ -f "$sub/requirements.txt" ]; then
      echo ">> ${action} :: $(basename "$exdir")/$(basename "$sub")"
      run_project "$sub"
    fi
  done
fi
