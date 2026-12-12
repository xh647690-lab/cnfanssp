import { articles } from '../lib/editorial.js';

export function GET({ site }) {
  const routes = ['/', '/catalog/', '/categories/', '/faq/', '/guides/',
    ...articles.map(({ slug }) => '/guides/' + slug + '/')];
  const entries = routes.map((route) => '<url><loc>' + new URL(route, site).href + '</loc></url>');
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') + '\n</urlset>\n',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
