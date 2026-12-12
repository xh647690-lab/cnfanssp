import {mkdir, readFile, writeFile} from 'node:fs/promises';

import {buildPages} from './pages.mjs';

const files = {};
const translations = JSON.parse(await readFile('editorial-translations.json', 'utf8'));
const snapshot = JSON.parse(await readFile('snapshot.json', 'utf8'));
for (const [path, name, type] of [
  ['/', 'index.html', 'text/html'],
  ['/style.css', 'style.css', 'text/css'],
  ['/i18n.js', 'i18n.js', 'text/javascript'],
  ['/app.js', 'app.js', 'text/javascript'],
]) {
  let source = await readFile('public/' + name, 'utf8');
  if (path === '/') {
    const initial = JSON.stringify(snapshot).replaceAll('<', '\\u003c');
    source = source.replace('</head>', '<script id="initial-catalog" type="application/json">' + initial + '</script>\n</head>');
  }
  if (path === '/') Object.assign(files, buildPages(source, translations));
  else files[path] = [type, source];
}
await mkdir('dist/server', {recursive:true});
const bundle = 'const files = ' + JSON.stringify(files) + ';\nconst snapshot = ' + JSON.stringify(snapshot) + ';\n';
const implementation = (await readFile('worker.mjs', 'utf8')).replace(/^import[^\n]*\n/, '');
await writeFile('dist/server/index.js', bundle + implementation);
