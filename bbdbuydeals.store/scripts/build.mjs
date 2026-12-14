import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import english from '../src/english.mjs';
import { origin } from '../src/domain.mjs';

for (const file of await readdir('src/locales')) {
  const locale = file.slice(0,-5);
  const dictionary = JSON.parse(await readFile(join('src/locales',file),'utf8'));
  for (const key of Object.keys(english)) {
    if (!dictionary[key]?.trim()) throw new Error('Missing '+locale+' translation for '+key);
  }
}

const mediaTypes = {
  '.html':'text/html; charset=utf-8', '.js':'application/javascript; charset=utf-8',
  '.json':'application/json; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.png':'image/png', '.ico':'image/x-icon',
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
const catalog = (await readFile('worker/catalog.mjs','utf8')).replaceAll('export function ', 'function ').replaceAll('export async function ', 'async function ');
const worker = (await readFile('worker/index.mjs','utf8')).replace("import { getCatalog } from './catalog.mjs';", '');
const pageUrls = Object.entries(assets)
  .filter(([path,asset]) => path.endsWith('/') && asset.type.startsWith('text/html'))
  .map(([path]) => new URL(path,origin).href);
assets['/sitemap.xml'] = {
  type:'application/xml; charset=utf-8',
  body:'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    + pageUrls.map(url=>'<url><loc>'+url+'</loc></url>').join('')
    + '</urlset>',
};
assets['/robots.txt'] = {
  type:'text/plain; charset=utf-8', body:'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n',
};
const source = 'const siteOrigin = '+JSON.stringify(origin)+';\nconst assets = '+JSON.stringify(assets)+';\n'+catalog+'\n'+worker;
await mkdir('dist/server',{recursive:true});
await mkdir('dist/pages',{recursive:true});
await writeFile('dist/server/index.js',source);
await writeFile('dist/pages/_worker.js',source);
