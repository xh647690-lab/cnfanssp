import { guides } from '../lib/editorial.mjs';

export function GET({ site }) {
  const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/',
    ...guides.map(guide => `/guides/${guide.slug}/`)];
  const urls = paths.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
