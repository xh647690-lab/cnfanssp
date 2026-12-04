#!/bin/sh
set -eu
node --check worker/index.mjs
node --check worker/content.mjs
node --check worker/locales.mjs
mkdir -p dist/server
{
  node --input-type=module -e 'import {readFileSync} from "node:fs"; const brandAssets = Object.fromEntries(["logo.png","favicon.png"].map(name => ["/" + name, readFileSync("assets/" + name).toString("base64")])); console.log("const brandAssets = " + JSON.stringify(brandAssets) + ";");'
  cat worker/content.mjs
  cat worker/locales.mjs
  tail -n +3 worker/index.mjs
} > dist/server/index.js
