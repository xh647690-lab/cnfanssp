import { articles } from '../editorial.mjs';
export function GET() {
  const shared = ['', 'catalog', 'categories'];
  const english = ['faq', 'faq/2', 'faq/3', 'articles', ...articles.map(([slug]) => 'articles/' + slug)];
  const paths = [...shared, ...english, ...['zh-cn','de','es','fr'].flatMap(locale => shared.map(page => [locale,page].filter(Boolean).join('/')))];
  const entries = paths.map(page => '<url><loc>https://oopbuyqc.store/' + (page ? page + '/' : '') + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml' } });
}
