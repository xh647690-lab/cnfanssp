#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
site_work=$(mktemp -d)
trap 'rm -rf -- "$site_work"' EXIT
tar -xzf cssbuystyle-source.tar.gz -C "$site_work"
(
  cd "$site_work"
  npm ci --no-audit --no-fund
  npm run build:pages
)
mkdir -p dist
cp -a "$site_work/dist/." dist/
