import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { siteOrigin } from '../src/lib/settings.mjs';

const dist = new URL('../dist/', import.meta.url);
const server = new URL('server/', dist);
const mime = {
  html: 'text/html; charset=utf-8',
  js: 'application/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8',
  css: 'text/css; charset=utf-8',
  png: 'image/png',
  ico: 'image/x-icon'
};

const assets = { '/robots.txt': {
  type: 'text/plain; charset=utf-8',
  body: 'User-agent: *\nDisallow: /api/\nSitemap: ' + siteOrigin + '/sitemap.xml\n'
} };
const paths = await readdir(dist, { recursive: true });
for (const path of paths) {
  const extension = path.split('.').at(-1);
  const type = mime[extension];
  if (!type || path.startsWith('server/')) continue;
  const base64 = extension === 'png' || extension === 'ico';
  const body = await readFile(new URL(path, dist), base64 ? 'base64' : 'utf8');
  assets['/' + path] = { type, body, base64 };
}
if (!assets['/index.html']) throw new Error('Missing Astro entry page');
const indexablePages = Object.keys(assets)
  .filter(path => path.endsWith('/index.html') && path !== '/register/index.html')
  .map(path => new URL(path.slice(0, -'index.html'.length), siteOrigin).href)
  .sort();
assets['/sitemap.xml'] = {
  type: 'application/xml; charset=utf-8',
  body: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + indexablePages.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')
    + '\n</urlset>\n'
};
await writeFile(new URL('robots.txt', dist), assets['/robots.txt'].body);
await writeFile(new URL('sitemap.xml', dist), assets['/sitemap.xml'].body);
await mkdir(server, { recursive: true });
await writeFile(new URL('assets.mjs', server), 'export const assets = ' + JSON.stringify(assets) + ';\n');
await cp(new URL('../src/lib/settings.mjs', import.meta.url), new URL('settings.mjs', server));
await cp(new URL('../src/worker.mjs', import.meta.url), new URL('index.js', server));
