import { mkdir, readdir, readFile, writeFile, copyFile } from 'node:fs/promises';

const files = (await readdir('dist', {recursive:true,withFileTypes:true}))
  .filter(entry => entry.isFile() && !entry.parentPath.startsWith('dist/server'));
const assets = Object.fromEntries(await Promise.all(files.map(async entry => {
  const path = entry.parentPath + '/' + entry.name;
  const key = path.slice(4).replace(/index\.html$/, '');
  const mime = {html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',xml:'application/xml',txt:'text/plain'}[entry.name.split('.').at(-1)];
  return [key, [await readFile(path,'utf8'),mime]];
})));
await mkdir('dist/server', {recursive:true});
await writeFile('dist/server/assets.mjs', 'export const assets = ' + JSON.stringify(assets) + ';');
await copyFile('worker/index.template.mjs','dist/server/index.js');
await copyFile('worker/catalog.mjs','dist/server/catalog.mjs');
