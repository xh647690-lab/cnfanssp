import { globSync, writeFileSync } from 'node:fs';
import config from '../astro.config.mjs';

const paths = globSync('dist/**/index.html')
  .map(file => file.slice('dist'.length, -'index.html'.length))
  .sort();
if (paths.length === 0) throw new Error('No built pages for sitemap');
const entries = paths.map(path => '  <url><loc>' + new URL(path, config.site).href + '</loc></url>');
writeFileSync('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  '</urlset>',
  ''
].join('\n'));
