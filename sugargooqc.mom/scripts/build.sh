#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
mkdir -p "$root/dist/server"
cat "$root/worker/editorial.js" "$root/worker/index.js" > "$root/dist/server/index.js"
