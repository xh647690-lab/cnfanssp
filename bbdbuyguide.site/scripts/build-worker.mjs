import { readdir, readFile, mkdir, writeFile, copyFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const types = {
  '.html':'text/html; charset=utf-8',
  '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8',
  '.png':'image/png',
  '.ico':'image/x-icon',
};
const files = {};
for (const entry of await readdir('dist', {recursive: true, withFileTypes: true})) {
  const extension = extname(entry.name);
  if (!entry.isFile() || !Object.hasOwn(types, extension)) continue;
  const path = join(entry.parentPath, entry.name);
  const binary = extension === '.png' || extension === '.ico';
  files['/' + path.slice(5)] = {type: types[extension], binary, body: await readFile(path, binary ? 'base64' : 'utf8')};
}
if (!files['/index.html']) throw new Error('Missing Astro homepage');
await mkdir('dist/server', {recursive:true});
const worker = await readFile('src/worker.mjs', 'utf8');
const preview = JSON.parse(await readFile('src/catalog-preview.json', 'utf8'));
const embedded = worker.replace("import { files } from './assets.mjs';", () => 'const files = ' + JSON.stringify(files) + ';')
  .replace("import previewProducts from './catalog-preview.json';", () => 'const previewProducts = ' + JSON.stringify(preview) + ';');
await writeFile('dist/server/index.js', embedded);
await copyFile('dist/server/index.js', 'dist/_worker.js');
