import { articles } from '../lib/editorial.mjs';
import { languages, localePath } from '../lib/languages.mjs';

export function GET() {
  const origin = 'https://superbuyfindslist.store';
  const paths = [
    ...Object.keys(languages).flatMap(locale => {
      const base = localePath(locale);
      return [base, base + 'categories/'];
    }),
    '/faq/',
    '/articles/',
    ...articles.map(([slug]) => `/articles/${slug}/`),
  ];
  const urls = paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
