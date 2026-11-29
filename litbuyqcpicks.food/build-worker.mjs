import { readFile, readdir, writeFile, mkdir, copyFile } from 'node:fs/promises';

const pages = {};
async function collect(directory, path) {
  for (const entry of await readdir(directory, {withFileTypes:true})) {
    if (entry.isDirectory() && entry.name !== 'server') {
      await collect(directory + '/' + entry.name, path + entry.name + '/');
    } else if (entry.name === 'index.html') {
      pages[path] = await readFile(directory + '/index.html', 'utf8');
    }
  }
}
await collect('dist', '/');
const brand = (await readFile('public/brand.png')).toString('base64');
const favicon = (await readFile('public/favicon.png')).toString('base64');
await mkdir('dist/server', {recursive:true});
await writeFile('dist/server/page.mjs', 'export const pages = ' + JSON.stringify(pages) + ';\nexport const brand = ' + JSON.stringify(brand) + ';\nexport const favicon = ' + JSON.stringify(favicon) + ';\n');

await copyFile('src/copy.mjs', 'dist/server/copy.mjs');
const worker = (await readFile('worker.mjs','utf8')).replace(/^import .+;$/gm, '');
const modules = await Promise.all(['dist/server/page.mjs','src/copy.mjs'].map(file => readFile(file,'utf8')));
await writeFile('dist/_worker.js', modules.map(source => source.replace(/^export const /gm, 'const ')).join('\n') + worker);
