import { languages, localePath } from '../ui.mjs';
import { guides } from '../editorial.mjs';

export function GET({ site }) {
  const sections = ['', 'catalog/', 'categories/', 'faq/', 'guides/', ...guides.map(({slug}) => 'guides/' + slug + '/')];
  const urls = Object.keys(languages).flatMap(locale =>
    sections.map(section => '<url><loc>' + new URL(localePath(locale) + section, site).href + '</loc></url>')
  );
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
