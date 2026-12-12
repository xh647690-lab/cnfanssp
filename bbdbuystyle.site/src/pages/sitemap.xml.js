import { guides } from '../editorial.mjs';

export function GET() {
  const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/',
    ...guides.map(([slug]) => '/guides/' + slug + '/')];
  const entries = paths.map(path => '<url><loc>https://bbdbuystyle.site' + path + '</loc></url>');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
