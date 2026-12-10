import { articles } from '../content.mjs';
export function GET() {
  const paths = ['/', '/categories/', '/faq/', '/guides/', ...articles.map(([slug]) => '/guides/' + slug + '/')];
  const entries = paths.map(path => '<url><loc>https://cnshoppercatalog.store' + path + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>', {headers:{'Content-Type':'application/xml'}});
}
