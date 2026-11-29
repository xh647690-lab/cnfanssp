import { readFile, readdir, writeFile } from 'node:fs/promises';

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
const content = 'const pages = ' + JSON.stringify(pages) + ';\n' +
  'const brand = ' + JSON.stringify(brand) + ';\n' +
  'const favicon = ' + JSON.stringify(favicon) + ';\n';
const copy = (await readFile('src/copy.mjs', 'utf8')).replace('export const languages', 'const languages');
const worker = (await readFile('worker.mjs', 'utf8')).replace(/^import .+;\r?\n/gm, '');
await writeFile('dist/_worker.js', content + copy + '\n' + worker);
