import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { renderPages } from './src/render.mjs';

const read = (file, encoding) => readFile(new URL('./src/'+file,import.meta.url),encoding);
const [shell,home,guides,script,logo,icon] = await Promise.all([
  ...['index.html','home.html','guides.txt','app.js'].map(file=>read(file,'utf8')),
  read('logo.png'), read('favicon.ico')
]);
const pages = renderPages(shell,home,guides);
const localeDir = new URL('./src/locales/',import.meta.url);
const files = (await readdir(localeDir)).filter(file=>file.endsWith('.json'));
const locales = Object.fromEntries(await Promise.all(files.map(async file => [
  file.slice(0,-5), JSON.parse(await readFile(new URL(file,localeDir),'utf8'))
])));
if (files.length !== 20) throw new Error('Expected 20 translated editorial dictionaries');
await mkdir('dist/server', {recursive:true});
// Include the complete language dictionaries in the same versioned script so
// selecting a language never depends on a separate network request.
const bundledScript = 'const EDITORIAL_LOCALES = '+JSON.stringify(locales)+';\n'+script;
const exports = {pages,script:bundledScript,locales, logo:logo.toString('base64'), icon:icon.toString('base64')};
await writeFile('dist/server/assets.js',Object.entries(exports).map(([key,value])=>'export const '+key+' = '+JSON.stringify(value)+';\n').join(''));
await copyFile('src/worker.mjs','dist/server/index.js');
