#!/usr/bin/env bash
# Baked into the image as the entrypoint. Provisions the (bind-mounted)
# workspace from the offline seed, then runs the requested command.
set -e

for candidate in /workspace/exercises /workspaces/exercises /workspace; do
  if [ -f "$candidate/_setup/install-all.sh" ]; then
    bash "$candidate/_setup/install-all.sh" || true
    break
  fi
done

exec "$@"
