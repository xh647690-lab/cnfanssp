import { articles } from '../lib/editorial.js';

export function GET({ site }) {
  const paths = ['/', '/products/', '/categories/', '/faq/', '/articles/',
    ...articles.map(({slug}) => '/articles/' + slug + '/')];
  const urls = paths.map(path => '<url><loc>' + new URL(path, site) + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
