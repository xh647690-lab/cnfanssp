import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { build } from 'esbuild';
import { siteOrigin } from './src/site.mjs';

const assets = {};
const types = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json; charset=utf-8' };
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else {
      const mime = types[path.split('.').at(-1)];
      if (mime) assets['/' + path.slice(5)] = { mime, body: await readFile(path, 'utf8') };
    }
  }
}
await collect('dist');
const urls = Object.keys(assets).filter(path => path.endsWith('/index.html'))
  .map(path => siteOrigin + path.slice(0, -'index.html'.length))
  .sort();
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') +
  '\n</urlset>\n';
assets['/sitemap.xml'] = { mime: 'application/xml; charset=utf-8', body: sitemap };
await writeFile('dist/sitemap.xml', sitemap);
const { outputFiles } = await build({
  entryPoints: ['worker.mjs'],
  format: 'esm',
  platform: 'browser',
  bundle: true,
  write: false,
});
await writeFile('dist/_worker.js', 'const assets = ' + JSON.stringify(assets) + ';\n' + outputFiles[0].text);
