import { articles } from '../editorial.mjs';
import { copy, homePath } from '../copy.mjs';

export function GET({ site }) {
  const pages = Object.keys(copy).flatMap(lang => [homePath(lang), homePath(lang) + 'categories/']);
  pages.push('/faq/', '/articles/', ...articles.map(article => '/articles/' + article.slug + '/'));
  const urls = pages.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
