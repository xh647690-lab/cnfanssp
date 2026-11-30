import { articles } from '../content.mjs';
export function GET({ site }) {
  const pages = ['', 'catalog/', 'categories/', 'faq/', 'faq/page-2/', 'faq/page-3/', 'faq/page-4/', 'articles/', ...articles.map(([slug]) => `articles/${slug}/`)];
  const entries = pages.map(path => `<url><loc>${new URL(path, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
