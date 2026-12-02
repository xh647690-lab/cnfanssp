import { articles } from '../editorial.mjs';
import { languages } from '../i18n.mjs';

export function GET({ site }) {
  const sections = ['', 'categories/', 'faq/', 'guides/', ...articles.map(article => 'guides/' + article.slug + '/')];
  const urls = Object.keys(languages).flatMap(lang =>
    sections.map(section => new URL((lang === 'en' ? '' : lang + '/') + section, site))
  );
  const entries = urls.map(url => '<url><loc>' + url.href + '</loc></url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n', {
    headers: { 'Content-Type': 'application/xml; charset=UTF-8' }
  });
}
