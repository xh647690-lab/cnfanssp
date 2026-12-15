import { faqs, guides } from '../lib/content.mjs';

export function GET({ site }) {
  const pages = new Set(faqs.map(({ page }) => page));
  const paths = [
    '/', '/catalog/', '/categories/', '/faq/', '/guides/', '/register/',
    ...[...pages].filter(page => page > 1).map(page => '/faq/' + page + '/'),
    ...guides.map(({ slug }) => '/guides/' + slug + '/')
  ];
  const entries = paths.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
