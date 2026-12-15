import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { renderPages } from './render.mjs';

const read = (file, encoding) => readFile(new URL('./'+file,import.meta.url),encoding);
const [shell,home,guides,script,logo,icon] = await Promise.all([
  ...['index.html','home.html','guides.txt','app.js'].map(file=>read(file,'utf8')),
  read('logo.png'), read('favicon.ico')
]);
const pages = renderPages(shell,home,guides);
const locales = JSON.parse(await read('translations.json','utf8'));
if (Object.keys(locales).length !== 20) throw new Error('Expected 20 translated editorial dictionaries');
await mkdir('dist/server', {recursive:true});
const exports = {pages,script,locales, logo:logo.toString('base64'), icon:icon.toString('base64')};
await writeFile('dist/server/assets.js',Object.entries(exports).map(([key,value])=>'export const '+key+' = '+JSON.stringify(value)+';\n').join(''));
await copyFile('worker.mjs','dist/server/index.js');
