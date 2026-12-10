import { guides } from '../content/editorial.mjs';

const origin = 'https://cnshoppercollections.store';
const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/', ...guides.map(([slug]) => '/guides/' + slug + '/')];

export function GET() {
  const entries = paths.map(path => '<url><loc>' + origin + path + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>', {
    headers: {'Content-Type': 'application/xml; charset=utf-8'},
  });
}
