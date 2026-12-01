import { articles } from '../guides.js';

export function GET({ site }) {
  const sections = ['', 'categories/', 'products/', 'faq/', 'faq/2/', 'faq/3/', 'faq/4/',
    'articles/', 'articles/page/2/', ...articles.map(([slug]) => 'articles/' + slug + '/')];
  const urls = ['', 'zh/', 'de/', 'es/', 'fr/'].flatMap(locale =>
    sections.map(section => '<url><loc>' + new URL(locale + section, site).href + '</loc></url>'));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') + '\n</urlset>\n', { headers: { 'Content-Type': 'application/xml' } });
}
