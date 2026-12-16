import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const files=['locales.js','brand.js','content.js','product-locales.js','worker.js'];
mkdirSync('dist',{recursive:true});
writeFileSync('dist/_worker.js',files.map(f=>readFileSync('src/'+f,'utf8')).join('\n'));
