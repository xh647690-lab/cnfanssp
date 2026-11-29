import { articles } from '../lib/editorial.mjs';
import { languages, localized } from '../lib/locales.mjs';

export function GET({site}) {
  const sections = ['', 'categories/', 'faq/', 'articles/', ...articles.map(([slug]) => 'articles/' + slug + '/')];
  const urls = Object.keys(languages).flatMap(lang => sections.map(section => new URL(localized(lang, section), site)));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map(url => '<url><loc>' + url.href + '</loc></url>').join('') + '</urlset>',
    {headers: {'Content-Type': 'application/xml'}});
}
