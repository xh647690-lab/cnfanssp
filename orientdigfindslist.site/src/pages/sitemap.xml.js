import { guides } from '../guides.js';

export function GET({ site }) {
  const routes = ['/', '/categories/', '/spreadsheet/', '/faq/', '/guides/',
    ...guides.map(({ slug }) => `/guides/${slug}/`)];
  const entries = routes.map((route) => `  <url><loc>${new URL(route, site).href}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
