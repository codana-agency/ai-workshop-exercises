#!/usr/bin/env bash
#
# check-tools.sh — verifieer dat de benodigde toolchains aanwezig zijn voor de
# workshop-oefeningen (Node 22+, npm, Python 3.12+, PHP 8.3+).
# De Docker-image draait op de laatste stabiele versies (Node 24, Python 3.14,
# PHP 8.5); deze minima gelden voor wie lokaal werkt.
#
# Gebruik:
#   chmod +x check-tools.sh
#   ./check-tools.sh
#
# Exit 0 als alles OK is; exit 1 als er iets ontbreekt of een versie te laag is.

set -u

# --- Kleuren (vallen terug op leeg als de terminal geen kleur ondersteunt) ---
if [ -t 1 ] && command -v tput >/dev/null 2>&1 && [ "$(tput colors 2>/dev/null || echo 0)" -ge 8 ]; then
  GREEN="$(tput setaf 2)"; RED="$(tput setaf 1)"; YELLOW="$(tput setaf 3)"; BOLD="$(tput bold)"; RESET="$(tput sgr0)"
else
  GREEN=""; RED=""; YELLOW=""; BOLD=""; RESET=""
fi

FAILURES=0
MISSING=()

pass() { printf "%s  OK %s %s\n"   "$GREEN" "$RESET" "$1"; }
fail() { printf "%s FAIL %s %s\n"  "$RED"   "$RESET" "$1"; FAILURES=$((FAILURES + 1)); }
warn() { printf "%s WARN %s %s\n"  "$YELLOW" "$RESET" "$1"; }

# Vergelijk twee dotted versies: geeft 0 (true) als $1 >= $2.
version_ge() {
  # $1 = gevonden versie, $2 = minimumversie
  [ "$(printf '%s\n%s\n' "$2" "$1" | sort -t. -k1,1n -k2,2n -k3,3n | head -n1)" = "$2" ]
}

# Haal de eerste "x.y(.z)" uit een string.
extract_version() {
  printf '%s' "$1" | grep -oE '[0-9]+\.[0-9]+(\.[0-9]+)?' | head -n1
}

check_tool() {
  # $1 = commando, $2 = minimumversie, $3 = versie-flag, $4 = label
  local cmd="$1" min="$2" flag="$3" label="$4"
  if ! command -v "$cmd" >/dev/null 2>&1; then
    fail "$label ontbreekt (commando '$cmd' niet gevonden, minimaal $min vereist)"
    MISSING+=("$label (>= $min)")
    return
  fi
  local raw ver
  raw="$("$cmd" "$flag" 2>&1)"
  ver="$(extract_version "$raw")"
  if [ -z "$ver" ]; then
    warn "$label gevonden, maar versie kon niet worden bepaald ('$cmd $flag')"
    return
  fi
  if version_ge "$ver" "$min"; then
    pass "$label $ver (>= $min)"
  else
    fail "$label $ver is te oud (minimaal $min vereist)"
    MISSING+=("$label (>= $min, nu $ver)")
  fi
}

printf "%sToolcheck voor de workshop-oefeningen%s\n" "$BOLD" "$RESET"
printf -- "----------------------------------------\n"

check_tool node   "22.0.0" "-v"        "Node.js"
check_tool npm    "10.0.0" "-v"        "npm"
check_tool python3 "3.12.0" "--version" "Python 3"
check_tool php    "8.3.0"  "--version" "PHP"

printf -- "----------------------------------------\n"

if [ "$FAILURES" -eq 0 ]; then
  printf "%sAlles in orde — je bent klaar om te starten.%s\n" "$GREEN" "$RESET"
  exit 0
fi

printf "%s%d probleem/problemen gevonden.%s Te installeren of te upgraden:\n" "$RED" "$FAILURES" "$RESET"
for item in "${MISSING[@]}"; do
  printf "  - %s\n" "$item"
done
printf "Zie %s_setup/README.md%s voor installatietips.\n" "$BOLD" "$RESET"
exit 1
