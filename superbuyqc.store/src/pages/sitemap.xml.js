import { pages, route } from '../lib/routes.mjs';
import { locales } from '../lib/languages.mjs';
export function GET({ site }) {
  const urls = Object.keys(locales).flatMap(language => pages.map(page => '<url><loc>' + new URL(route(page, language), site).href + '</loc></url>'));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', { headers: {'Content-Type':'application/xml; charset=utf-8'} });
}
