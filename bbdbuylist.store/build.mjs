import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';

const assetTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};
const entries = await readdir('dist', {recursive: true, withFileTypes: true});
const assets = {};
for (const entry of entries) {
  const type = assetTypes[extname(entry.name)];
  const file = join(entry.parentPath, entry.name);
  const name = relative('dist', file);
  if (!entry.isFile() || !type || name.startsWith('server/') || name === '_worker.js') continue;
  const binary = type.startsWith('image/');
  assets[name] = { type, binary, body: await readFile(file, binary ? 'base64' : 'utf8') };
}
assets['catalog.json'] = {body:await readFile('src/catalog.json','utf8')};
const pages = Object.keys(assets).filter(name => name.endsWith('index.html')).sort();
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + pages.map(name => '  <url><loc>https://bbdbuylist.store/' + name.slice(0, -'index.html'.length) + '</loc></url>').join('\n')
  + '\n</urlset>\n';
assets['sitemap.xml'] = {type: assetTypes['.xml'], body: sitemap};
await writeFile('dist/sitemap.xml', sitemap);
const parser = await readFile('src/catalog-parser.js', 'utf8');
const worker = await readFile('src/worker.js', 'utf8');
await mkdir('dist/server', { recursive: true });
const bundle = 'const assets = ' + JSON.stringify(assets) + ';\n' + parser + '\n' + worker;
await Promise.all([
  writeFile('dist/server/index.js', bundle),
  writeFile('dist/_worker.js', bundle),
]);
