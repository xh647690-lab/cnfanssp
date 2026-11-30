import { articles } from '../editorial';

export function GET() {
  const paths = ['/', '/faq/', '/articles/', ...articles.map(({ slug }) => `/articles/${slug}/`)];
  const urls = paths.map((path) => `<url><loc>https://oopbuyqcpicks.food${path}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
