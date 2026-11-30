import { locales } from '../copy.mjs';

export const GET = ({ site }) => {
  const urls = Object.keys(locales).map(locale => new URL(locale === 'en' ? '/' : '/' + locale + '/', site));
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map(url => '<url><loc>' + url.href + '</loc></url>').join('') +
    '</urlset>\n',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
