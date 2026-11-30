import { articles } from '../content.mjs';
import { translations } from '../locales.mjs';

export function GET({ site }) {
  const pages = ['', 'categories/', 'faq/', 'articles/', ...articles.map(({ slug }) => `articles/${slug}/`)];
  const localized = Object.keys(translations).flatMap(language =>
    pages.map(page => new URL(language === 'en' ? page : `${language}/${page}`, site).href)
  );
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    localized.map(url => `  <url><loc>${url}</loc></url>`).join('\n') + '\n</urlset>\n',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
