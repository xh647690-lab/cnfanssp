import { languagePrefixes, routes } from '../routes.mjs';

export const GET = ({ site }) => {
  const urls = languagePrefixes.flatMap(prefix => routes.map(route =>
    '<url><loc>' + new URL(prefix + route, site).href + '</loc></url>'
  ));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('\n') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
