import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

async function readAssets(directory, prefix = '/') {
  const entries = await Promise.all((await readdir(directory, { withFileTypes: true })).map(async entry => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return readAssets(path, prefix + entry.name + '/');
    const type = types[extname(entry.name)];
    if (!type) throw new Error('Unsupported asset: ' + path);
    const route = prefix + (entry.name === 'index.html' ? '' : entry.name);
    const binary = type.startsWith('image/');
    return [[route, { type, binary, body: await readFile(path, binary ? 'base64' : 'utf8') }]];
  }));
  return entries.flat();
}

const assets = Object.fromEntries(await readAssets('dist'));
const urls = Object.entries(assets)
  .filter(([, asset]) => asset.type.startsWith('text/html'))
  .map(([route]) => '<url><loc>https://bbdbuyguide.store' + route + '</loc></url>');
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>';
assets['/sitemap.xml'] = { type: 'application/xml; charset=utf-8', binary: false, body: sitemap };
await writeFile('dist/sitemap.xml', sitemap);
const parser = await readFile('worker/catalog.js', 'utf8');
const gateway = await readFile('worker/gateway.js', 'utf8');
await writeFile('dist/_worker.js', 'const assets = ' + JSON.stringify(assets) + ';\n' + parser + '\n' + gateway);
