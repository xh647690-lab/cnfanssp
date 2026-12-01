import { locales, pathFor } from '../lib/locales.js';
import { articles } from '../lib/editorial.js';

export function GET() {
  const origin = 'https://superbuypicks.shop';
  const routes = ['', 'categories', 'spreadsheet', 'faq', 'articles', ...articles.map(({slug}) => 'articles/' + slug)];
  const urls = Object.keys(locales).flatMap(lang => routes.map(route => '<url><loc>' + origin + pathFor(lang, route) + '</loc></url>'));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>', {headers: {'Content-Type':'application/xml; charset=utf-8'}});
}
