import { guides } from '../editorial.mjs';

export function GET({ site }) {
  const paths = ['/', '/categories/', '/catalog/', '/faq/', '/guides/',
    ...guides.map(({ id }) => '/guides/' + id + '/')];
  const entries = paths.map((path) => '<url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>',
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
