#!/usr/bin/env sh
# Lokale "CI"-guard. Draai met: npm run ci
#
# EXERCISE: deze lokale pipeline draait nu alleen de tests. Maak er een echte
# guard van door de andere checks te activeren (lint, format, typecheck).
set -e

# npm run lint
# npm run format
# npm run typecheck
npm test
