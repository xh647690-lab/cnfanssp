import {mkdir, readdir, readFile, writeFile} from 'node:fs/promises';

const types = {
  html:'text/html; charset=utf-8',
  css:'text/css; charset=utf-8',
  js:'text/javascript; charset=utf-8',
  json:'application/json; charset=utf-8',
  txt:'text/plain; charset=utf-8',
  xml:'application/xml; charset=utf-8',
};
const entries = await readdir('dist', {recursive:true, withFileTypes:true});
const files = entries.filter(entry => entry.isFile() && !entry.parentPath.startsWith('dist/server'));
const assets = Object.fromEntries(await Promise.all(files.map(async entry => {
  const path = entry.parentPath + '/' + entry.name;
  const route = path.slice('dist'.length).replace(/index\.html$/, '');
  return [route, {body:await readFile(path, 'utf8'), type:types[entry.name.split('.').at(-1)]}];
})));
const origin = 'https://vigorbuycatalog.site';
const urls = Object.entries(assets)
  .filter(([, asset]) => asset.type === types.html)
  .map(([path]) => `  <url><loc>${origin}${path}</loc></url>`)
  .sort();
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.join('\n') + '\n</urlset>\n';
const robots = 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n';
assets['/sitemap.xml'] = {body:sitemap,type:types.xml};
assets['/robots.txt'] = {body:robots,type:types.txt};
await writeFile('dist/sitemap.xml',sitemap);
await writeFile('dist/robots.txt',robots);

await mkdir('dist/server', {recursive:true});
const catalogSource = (await readFile('worker/catalog.mjs','utf8')).replace('export async function catalog', 'async function catalog');
const serverSource = (await readFile('worker/serve.mjs','utf8')).replace(/^import[^\n]+\n/gm,'');
const bundle = 'const assets = ' + JSON.stringify(assets) + ';\n' + catalogSource + '\n' + serverSource;
await writeFile('dist/server/index.js',bundle);
await writeFile('dist/_worker.js',bundle);
