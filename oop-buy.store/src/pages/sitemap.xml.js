import { localeCodes, route, sections } from '../routes.mjs';

export function GET({ site }) {
  const paths = localeCodes.flatMap(lang => sections.map(page => route(lang, page)));
  const entries = paths.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
