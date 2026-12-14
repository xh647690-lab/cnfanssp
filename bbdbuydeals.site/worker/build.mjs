import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { buildPages } from './pages.mjs';
import { editorialKeys, editorialLanguages } from '../content/editorial.mjs';

const locales = Object.fromEntries(await Promise.all(editorialLanguages.map(async code => {
  const entries = JSON.parse(await readFile(new URL('../content/locales/' + code + '.json', import.meta.url), 'utf8'));
  if (entries.length !== editorialKeys.length || entries.some(entry => typeof entry !== 'string' || !entry.trim())) {
    throw new Error('Incomplete editorial locale: ' + code);
  }
  return [code, entries];
})));

const files = [
  ['/style.css', 'text/css; charset=utf-8'],
  ['/app.js', 'text/javascript; charset=utf-8'],
  ['/editorial-ui.js', 'text/javascript; charset=utf-8'],
];
const assets = Object.fromEntries(await Promise.all(files.map(async ([url, type]) => [
  url, { type, body: await readFile(new URL('../dist' + url, import.meta.url), 'utf8') },
])));
const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
for (const [url, body] of Object.entries(buildPages(template, locales))) {
  assets[url] = { type: 'text/html; charset=utf-8', body };
}
const catalog = await readFile(new URL('./catalog.mjs', import.meta.url), 'utf8');
const entry = await readFile(new URL('./index.mjs', import.meta.url), 'utf8');
const output = new URL('../dist/server/', import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL('index.js', output), 'const assets = ' + JSON.stringify(assets) + ';\n' + catalog + '\n' + entry);
