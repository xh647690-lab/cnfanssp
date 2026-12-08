import { guides } from '../editorial.js';

export function GET() {
  const origin = 'https://orientdigcatalog.site';
  const paths = ['/', '/categories/', '/faq/', '/guides/', ...guides.map(({ slug }) => `/guides/${slug}/`)];
  const urls = paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
