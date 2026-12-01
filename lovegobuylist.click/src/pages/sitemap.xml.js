import { origin, languages, pages, routeFor } from '../lib/site.mjs';

export function GET() {
  const entries = pages.flatMap(page => Object.keys(languages).map(lang =>
    '<url><loc>' + origin + routeFor(page, lang) + '</loc></url>'
  ));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('\n') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
