import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
mkdirSync('dist',{recursive:true});const editorial=readFileSync('editorial.mjs','utf8').replaceAll('export const ','const ');
writeFileSync('dist/_worker.js',editorial+'\n'+readFileSync('worker.mjs','utf8'));
writeFileSync('dist/_routes.json',JSON.stringify({version:1,include:['/*'],exclude:[]}));
