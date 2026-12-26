import fs from 'node:fs';
fs.mkdirSync('dist/server',{recursive:true});
const brand=fs.readFileSync('brand.js','utf8').replaceAll('export const ','const ');
const editorial=fs.readFileSync('editorial.js','utf8').replaceAll('export const ','const ');
const translations='const locales='+fs.readFileSync('locales.json','utf8')+';\nconst editorialLocales='+fs.readFileSync('editorial-locales.json','utf8')+';\n';
fs.writeFileSync('dist/server/index.js',brand+'\n'+editorial+'\n'+translations+fs.readFileSync('worker.js','utf8'));
