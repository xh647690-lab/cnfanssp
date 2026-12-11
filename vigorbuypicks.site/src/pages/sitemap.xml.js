import { articles } from '../editorial.mjs';

export function GET({ site }) {
  const routes = ['/', '/categories/', '/faq/', '/guides/', ...articles.map(([slug]) => `/guides/${slug}/`)];
  const entries = routes.map(path => `<url><loc>${new URL(path, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
