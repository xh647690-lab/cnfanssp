import { articles } from '../lib/editorial.mjs';

export function GET({ site }) {
  const pages = ['', 'zh/', 'de/', 'es/', 'fr/', 'faq/', 'articles/',
    ...articles.map(({ slug }) => 'articles/' + slug + '/')];
  const entries = pages.map(page => '<url><loc>' + new URL(page, site).href + '</loc></url>');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
