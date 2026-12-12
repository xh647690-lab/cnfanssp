import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.json': 'application/json',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const assets = {};
for (const file of await readdir('dist', { recursive: true })) {
  const type = types[extname(file)];
  if (!type) continue;
  const route = ('/' + file).replace(/index\.html$/, '');
  const binary = type.startsWith('image/');
  const contents = await readFile('dist/' + file, binary ? 'base64' : 'utf8');
  assets[route] = [contents, type, binary];
}
if (!assets['/']) throw new Error('Astro homepage is missing');

await mkdir('dist/server', { recursive: true });
await Promise.all([
  writeFile('dist/server/assets.mjs', 'export const assets = ' + JSON.stringify(assets)),
  cp('worker/index.mjs', 'dist/server/index.js'),
  cp('worker/catalog.mjs', 'dist/server/catalog.mjs'),
]);
