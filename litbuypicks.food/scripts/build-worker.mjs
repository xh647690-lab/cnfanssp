import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { locales } from '../src/locales.mjs';
import { articles } from '../src/editorial.mjs';

const routes = ['', 'catalogue', 'categories', 'faq', 'guides', ...articles.map(([slug]) => 'guides/' + slug)];
const pages = Object.fromEntries(await Promise.all(Object.keys(locales).flatMap(lang => routes.map(async route => {
  const directory = [lang === 'en' ? '' : lang, route].filter(Boolean).join('/');
  const file = directory ? 'dist/' + directory + '/index.html' : 'dist/index.html';
  const html = await readFile(file, 'utf8');
  if ((!route || route === 'catalogue') && !html.includes('<!--CATALOGUE-->')) throw new Error('Catalogue slot missing in ' + file);
  return ['/' + directory, html];
}))));
const worker = await readFile(new URL('../src/worker.mjs', import.meta.url), 'utf8');
const translations = Object.fromEntries(Object.entries(locales).map(([lang, values]) => [lang, values.slice(9,13)]));
const assets = {
  '/favicon.png': ['image/png', await readFile('public/favicon.png', 'base64')],
  '/litbuy-logo.png': ['image/png', await readFile('public/litbuy-logo.png', 'base64')],
};
await mkdir('pages-dist', {recursive:true});
await writeFile('pages-dist/_worker.js', 'const pages = ' + JSON.stringify(pages) + ';\nconst translations = ' + JSON.stringify(translations) + ';\nconst assets = ' + JSON.stringify(assets) + ';\n' + worker);

await copyFile('public/favicon.png', 'pages-dist/favicon.png');
