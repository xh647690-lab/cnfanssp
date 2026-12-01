import { locales } from '../lib/locales.js';
import { pages } from '../lib/routes.js';

export function GET({ site }) {
  const entries = locales.flatMap(({ code }) => pages.map(page => {
    const path = [code === 'en' ? '' : code, page].filter(Boolean).join('/');
    return '<url><loc>' + new URL(path ? '/' + path + '/' : '/', site) + '</loc></url>';
  }));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('\n') + '</urlset>', {
    headers: {'Content-Type': 'application/xml; charset=utf-8'}
  });
}
