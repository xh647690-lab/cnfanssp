import { guides } from '../editorial.js';

export function GET() {
  const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/',
    ...guides.map(({ slug }) => '/guides/' + slug + '/')];
  const urls = paths.map(path => '<url><loc>https://sugargoofindslist.click' + path + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
