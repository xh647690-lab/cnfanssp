import { articles } from '../editorial';
const origin = 'https://orientdiglist.store';
export function GET() {
  const paths = ['/', '/categories/', '/catalogue/', '/faq/', '/guides/', ...articles.map(([slug]) => '/guides/' + slug + '/')];
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map(path => '  <url><loc>' + origin + path + '</loc></url>').join('\n') +
    '\n</urlset>\n', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
