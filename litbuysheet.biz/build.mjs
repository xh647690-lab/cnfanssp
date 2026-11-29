import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { routes } from './src/routes.js';
import { words } from './src/locale.js';
const entries = await Promise.all(routes.map(async ({url}) => [
  url, await readFile('dist' + url + 'index.html', 'utf8')
]));
const runtime = (await readFile('src/worker.js', 'utf8')).split('\n').slice(2).join('\n');
await mkdir('pages-dist', {recursive: true});
await writeFile('pages-dist/_worker.js', [
  'const pages = ' + JSON.stringify(Object.fromEntries(entries)) + ';',
  'const words = ' + JSON.stringify(words) + ';',
  runtime
].join('\n'));

await cp('public', 'pages-dist', {recursive: true});
