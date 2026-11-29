import { articles } from '../lib/editorial.mjs';

export function GET({ site }) {
  const routes = ['', 'catalog/', 'categories/', 'faq/', 'faq/2/', 'faq/3/',
    'articles/', 'articles/2/', ...articles.map(([slug]) => 'articles/' + slug + '/')];
  const urls = routes.map((path) => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
