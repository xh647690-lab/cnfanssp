import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { locales } from '../public/locales.js';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

async function deployableFiles(directory, prefix = '/') {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async entry => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return deployableFiles(path, prefix + entry.name + '/');
    const type = types[extname(entry.name)];
    if (!type) throw new Error('Unknown asset type: ' + entry.name);
    const binary = type.startsWith('image/');
    const body = await readFile(path, binary ? 'base64' : 'utf8');
    return [[prefix + (entry.name === 'index.html' ? '' : entry.name), { body, type, binary }]];
  }));
  return files.flat();
}

const assets = Object.fromEntries(await deployableFiles('dist/client'));
const copyKeys = new Set();
for (const { type, body } of Object.values(assets)) {
  if (!type.startsWith('text/html')) continue;
  for (const [, key] of body.matchAll(/data-(?:copy|title-key)="([^"]+)"/g)) copyKeys.add(key);
}
for (const locale of Object.keys(locales)) {
  const asset = assets['/translations/' + locale + '.json'];
  if (!asset) throw new Error('Missing language pack: ' + locale);
  const copy = JSON.parse(asset.body);
  for (const key of copyKeys) {
    if (typeof copy[key] !== 'string' || !copy[key].trim()) {
      throw new Error('Missing copy in ' + locale + ': ' + key);
    }
  }
}
const catalog = await readFile('worker/catalog.js', 'utf8');
const worker = (await readFile('worker/index.js', 'utf8')).replace(/^import[^\n]+\n/, '');
await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/index.js', 'const assets = ' + JSON.stringify(assets) + ';\n' + catalog + '\n' + worker);
