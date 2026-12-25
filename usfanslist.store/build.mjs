import {readFile,writeFile,mkdir} from 'node:fs/promises';
const sources=await Promise.all(['i18n','extra','all-locales','worker'].map(s=>readFile('src/'+s+'.mjs','utf8')));
const bundled=sources.map(s=>s.replace(/^import .*\n/gm,'').replace(/^export const /gm,'const ')).join('\n');
await mkdir('dist/server',{recursive:true});await writeFile('dist/server/index.js',bundled);
