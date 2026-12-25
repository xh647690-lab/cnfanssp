#!/usr/bin/env bash
set -euo pipefail
project_root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
dist_root="$project_root/dist"
rm -rf "$dist_root"
mkdir -p "$dist_root/server" "$dist_root/.openai"
node --input-type=module - "$project_root" <<'JS'
import {readFileSync,writeFileSync} from 'node:fs';
const root=process.argv[2],source=readFileSync(root+'/worker/index.js','utf8');
const json=JSON.stringify(JSON.parse(readFileSync(root+'/worker/editorial-locales.json','utf8')));
const marker='import editorial from "./editorial-locales.json" with {type:"json"};';
if(!source.includes(marker))throw Error('missing locale import');
writeFileSync(root+'/dist/server/index.js',source.replace(marker,()=> 'const editorial='+json+';'));
JS
cp "$project_root/.openai/hosting.json" "$dist_root/.openai/hosting.json"
echo "Built $dist_root"
