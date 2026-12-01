import type { APIRoute } from 'astro';
import { articles } from '../lib/editorial.mjs';

export const GET: APIRoute = ({site}) => {
  const pages = ['', 'categories/', 'products/', 'faq/', 'articles/',
    ...articles.map(({slug}) => `articles/${slug}/`)];
  const urls = ['', 'zh/', 'de/', 'es/', 'fr/'].flatMap(locale =>
    pages.map(path => `<url><loc>${new URL(locale + path, site).href}</loc></url>`));
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') + '\n</urlset>\n',
    {headers: {'Content-Type': 'application/xml; charset=utf-8'}},
  );
};
