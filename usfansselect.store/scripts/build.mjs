import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const source=readFileSync('worker/index.js','utf8');
const json=JSON.stringify(JSON.parse(readFileSync('worker/editorial-locales.json','utf8')));
const marker='import editorial from "./editorial-locales.json" with {type:"json"};';
if(!source.includes(marker))throw Error('missing locale import');
mkdirSync('dist/server',{recursive:true});
writeFileSync('dist/server/index.js',source.replace(marker,()=> 'const editorial='+json+';'));
