import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
mkdirSync('dist/server',{recursive:true});
const text=readFileSync('worker/index.js','utf8').replace('/*__LOCALIZATION__*/null',()=>readFileSync('worker/editorial.json','utf8'));
writeFileSync('dist/server/index.js',text);
