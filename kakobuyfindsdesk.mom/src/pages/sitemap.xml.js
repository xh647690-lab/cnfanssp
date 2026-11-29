import { locales, pagePath } from '../lib/locales.mjs';
import { articles } from '../lib/editorial.mjs';

export function GET({ site }) {
  const sections = ['', 'categories'];
  const editorial = ['faq', 'guides', ...articles.map(article => 'guides/' + article.slug)];
  const paths = Object.keys(locales).flatMap(lang =>
    (lang === 'en' ? [...sections, ...editorial] : sections).map(section => pagePath(lang, section))
  );
  const urls = paths.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
