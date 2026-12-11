import { articles } from '../lib/editorial.mjs';

export function GET({ site }) {
  const paths = ['/', '/spreadsheet/', '/categories/', '/faq/', '/guides/',
    ...articles.map(({ slug }) => `/guides/${slug}/`)];
  const entries = paths.map(path => `<url><loc>${new URL(path, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
