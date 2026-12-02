import { articles } from '../data/guides.mjs';

export function GET({ site }) {
  const pages = ['', 'catalog/', 'categories/', 'faq/', 'articles/', ...articles.map(({ slug }) => 'articles/' + slug + '/')];
  const locales = ['', 'zh/', 'de/', 'es/', 'fr/'];
  const entries = locales.flatMap(locale => pages.map(page => '<url><loc>' + new URL(locale + page, site).href + '</loc></url>'));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
