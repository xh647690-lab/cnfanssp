import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import english from '../src/english.mjs';
import { featuredProducts } from '../src/content.mjs';
import { locales } from '../src/localization.mjs';

const editorialDictionaries = {};

for (const file of await readdir('src/locales')) {
  const locale = file.slice(0,-5);
  const dictionary = JSON.parse(await readFile(join('src/locales',file),'utf8'));
  editorialDictionaries[locale] = dictionary;
  for (const key of Object.keys(english)) {
    if (!dictionary[key]?.trim()) throw new Error('Missing '+locale+' translation for '+key);
  }
}

for (const code of Object.keys(locales).filter(code => code !== 'en')) {
  if (!editorialDictionaries[code]) throw new Error('Missing locale ' + code);
}

const mediaTypes = {
  '.html':'text/html; charset=utf-8', '.js':'application/javascript; charset=utf-8',
  '.json':'application/json; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.png':'image/png', '.ico':'image/x-icon', '.svg':'image/svg+xml',
};
const assets = {};
async function packageAssets(directory, prefix = '') {
  const entries = await readdir(directory,{withFileTypes:true});
  for (const entry of entries.sort((a,b) => a.name.localeCompare(b.name))) {
    const name = prefix + '/' + entry.name;
    const path = join(directory,entry.name);
    if (entry.isDirectory()) {
      await packageAssets(path,name);
      continue;
    }
    const extension = extname(name);
    const type = mediaTypes[extension];
    if (!type) continue;
    const binary = extension === '.png' || extension === '.ico';
    const body = await readFile(path, binary ? 'base64' : 'utf8');
    const route = name.endsWith('/index.html') ? name.slice(0,-'index.html'.length) : name;
    assets[route] = {type,body,binary};
  }
}
await packageAssets('build');
const siteOrigin = 'https://cssbuylist.store';
const sitemapEntries = Object.keys(assets).filter(path => assets[path].type.startsWith('text/html')).sort();
assets['/sitemap.xml'] = {
  type:'application/xml; charset=utf-8',
  body:'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + sitemapEntries.map(path => '  <url><loc>' + siteOrigin + path + '</loc></url>').join('\n')
    + '\n</urlset>\n',
};
assets['/robots.txt'] = {
  type:'text/plain; charset=utf-8',
  body:'User-agent: *\nDisallow: /api/\nSitemap: ' + siteOrigin + '/sitemap.xml\n',
};
const catalog = (await readFile('worker/catalog.mjs','utf8')).replace("import { featuredProducts } from '../src/content.mjs';", '').replaceAll('export function ', 'function ').replaceAll('export async function ', 'async function ');
const worker = (await readFile('worker/index.mjs','utf8')).replace("import { getCatalog } from './catalog.mjs';", '');
await mkdir('dist/server',{recursive:true});
const localization = (await readFile('src/localization.mjs','utf8')).replace(/^export /gm, '');
const localizePage = await readFile('worker/localization.mjs','utf8');
await writeFile('dist/server/index.js', [
  'const assets = ' + JSON.stringify(assets) + ';',
  'const editorialDictionaries = ' + JSON.stringify(editorialDictionaries) + ';',
  'const featuredProducts = ' + JSON.stringify(featuredProducts) + ';',
  catalog, localization, localizePage, worker,
].join('\n'));
