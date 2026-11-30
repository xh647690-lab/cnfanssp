import { locales } from '../locales.mjs';
import { pages, route } from '../routes.mjs';

export function GET({ site }) {
  const urls = Object.keys(locales).flatMap((locale) => ['', ...pages].map((page) => {
    const loc = new URL(route(locale, page), site);
    return '<url><loc>' + loc.href + '</loc></url>';
  }));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
