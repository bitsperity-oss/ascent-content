#!/usr/bin/env bash
# Builds a work and takes its pictures, at most four works at a time on this machine. shared/look.sh <folder> [options of look]
set -euo pipefail
cd "$(dirname "$0")/.."
name=$1; shift
export PATH="$HOME/.nvm/versions/node/v22.23.2/bin:$PATH"
(cd "src/$name" && node build.js)
while :; do
  for slot in 1 2 3 4; do
    exec 9>"/tmp/ascent-look-$slot.lock"
    if flock -n 9; then nice -n 10 node tools/look.js "works/$name" "$@"; exit $?; fi
  done
  sleep 3
done
