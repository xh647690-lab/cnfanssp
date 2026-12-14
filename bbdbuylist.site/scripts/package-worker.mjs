import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const mime = {
  '.html': 'text/html;charset=UTF-8',
  '.css': 'text/css;charset=UTF-8',
  '.js': 'text/javascript;charset=UTF-8',
  '.json': 'application/json;charset=UTF-8',
};
const assets = {};
for (const path of await readdir(dist, { recursive: true })) {
  if (path.startsWith('server/')) continue;
  const contentType = mime[extname(path)];
  if (!contentType) continue;
  const urlPath = '/' + path.replace(/(^|\/)index\.html$/, '$1');
  assets[urlPath] = { body: await readFile(new URL(path, dist), 'utf8'), contentType };
}

const source = await readFile(new URL('../worker.mjs', import.meta.url), 'utf8');
await mkdir(new URL('server/', dist), { recursive: true });


const origin = 'https://bbdbuylist.site';
const routes = Object.entries(assets).filter(([, asset]) => asset.contentType.startsWith('text/html')).map(([path]) => path).sort();
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map((path) => '  <url><loc>' + origin + path + '</loc></url>').join('\n') +
  '\n</urlset>\n';
const robots = 'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + origin + '/sitemap.xml\n';
await writeFile(new URL('robots.txt', dist), robots);
await writeFile(new URL('sitemap.xml', dist), sitemap);
const worker = 'const assets = ' + JSON.stringify(assets) + ';\n' +
  'const robots = ' + JSON.stringify(robots) + ';\n' +
  'const sitemap = ' + JSON.stringify(sitemap) + ';\n' + source;
await writeFile(new URL('server/index.js', dist), worker);
await writeFile(new URL('_worker.js', dist), worker);
