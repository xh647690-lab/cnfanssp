import { guides } from '../editorial.js';

export function GET({ site }) {
  const paths = ['/', '/categories/', '/products/', '/faq/', '/guides/', ...guides.map(({ slug }) => '/guides/' + slug + '/')];
  const urls = paths.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
