import { mkdir, readFile, writeFile } from 'node:fs/promises';
const read = file => readFile(new URL('../'+file,import.meta.url),'utf8');
const [editorial,translations,extras,site,logo,icon] = await Promise.all([
  read('worker/editorial.js'),read('worker/translations.json'),read('worker/extra-languages.js'),read('worker/index.js'),
  readFile(new URL('../worker/joyagoo-wordmark.png',import.meta.url)),
  readFile(new URL('../worker/joyagoo-favicon.png',import.meta.url))
]);
await mkdir('dist/server',{recursive:true});
await writeFile('dist/server/index.js','const brandAssets = '+JSON.stringify({'/logo.png':logo.toString('base64'),'/favicon.png':icon.toString('base64')})+';\n'+editorial+'\nconst translations = '+translations+';\n'+extras+'\n'+site);
