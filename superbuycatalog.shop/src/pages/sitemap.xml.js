import { languages } from '../lib/languages.mjs';
import { guides } from '../lib/editorial.mjs';

export function GET({ site }) {
  const catalogRoutes = Object.keys(languages).flatMap(language => {
    const prefix = language === 'en' ? '/' : '/' + language + '/';
    return ['', 'spreadsheet/', 'categories/'].map(path => prefix + path);
  });
  const editorialRoutes = ['/faq/', '/guides/', ...guides.map(([slug]) => '/guides/' + slug + '/')];
  const urls = [...catalogRoutes, ...editorialRoutes].map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
