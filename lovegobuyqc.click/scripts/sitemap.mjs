import { readdir, writeFile } from 'node:fs/promises';
import config from '../astro.config.mjs';

const pages = (await readdir('dist', { recursive: true }))
  .filter(path => path === 'index.html' || path.endsWith('/index.html'))
  .sort();
const entries = pages.map(path => {
  const url = new URL('/' + path.slice(0, -'index.html'.length), config.site);
  return '  <url><loc>' + url.href + '</loc></url>';
});
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries, '</urlset>', '',
].join('\n'));
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + config.site + '/sitemap.xml\n');
