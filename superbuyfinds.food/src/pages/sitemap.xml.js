import {locales, pathFor, routes, site} from '../routes.mjs';

export function GET() {
  const entries = routes.flatMap(route => locales.map(locale => `  <url><loc>${site + pathFor(locale, route)}</loc></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`, {
    headers: {'Content-Type': 'application/xml; charset=utf-8'},
  });
}
