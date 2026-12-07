import { articles } from '../content';
export function GET() {
  const paths = ['/', '/categories/', '/products/', '/faq/', '/guides/', ...articles.map(({slug}) => '/guides/' + slug + '/')];
  const urls = paths.map(path => '<url><loc>https://orientdigpicks.site' + path + '</loc></url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', { headers: {'Content-Type': 'application/xml; charset=utf-8'} });
}
