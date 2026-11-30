import { articles } from '../lib/guides.mjs';
import { faqPages, locales, route } from '../lib/routes.mjs';

export function GET({ site }) {
  const sections = ['', 'categories', 'spreadsheet', 'articles',
    ...faqPages.map(number => number === 1 ? 'faq' : 'faq/page/' + number),
    ...articles.map(([slug]) => 'articles/' + slug)];
  const urls = sections.flatMap(section =>
    (section.startsWith('faq') || section.startsWith('articles') ? ['en'] : locales)
      .map(locale => '<url><loc>' + new URL(route(locale, section), site).href + '</loc></url>'));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
