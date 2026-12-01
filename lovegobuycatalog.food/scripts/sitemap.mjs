import { readdir, readFile, writeFile } from 'node:fs/promises';
import config from '../astro.config.mjs';

const files = await readdir('dist', {recursive: true});
const urls = [];
for (const file of files.filter(file => file.split(/[\\/]/).at(-1) === 'index.html').sort()) {
  const html = await readFile('dist/' + file, 'utf8');
  if (html.includes('name="robots" content="noindex"')) continue;
  const path = file.replaceAll('\\', '/').slice(0, -'index.html'.length);
  urls.push(new URL('/' + path, config.site).href);
}
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n');
