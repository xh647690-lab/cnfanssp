import { guides } from '../editorial.mjs';

export function GET() {
  const site = 'https://orientdigqc.store';
  const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/', ...guides.map(({ slug }) => '/guides/' + slug + '/')];
  const entries = paths.map(path => '<url><loc>' + site + path + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
