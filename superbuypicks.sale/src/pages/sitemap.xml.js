import { languages, pages, route } from '../routes.js';

export function GET({ site }) {
  const urls = languages.flatMap(lang => pages
    .filter(page => lang === 'en' || ['','catalog','categories'].includes(page))
    .map(page => '<url><loc>' + new URL(route(page, lang), site).href + '</loc></url>'));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
