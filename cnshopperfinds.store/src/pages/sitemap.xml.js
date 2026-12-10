import { guides } from '../editorial.mjs';

export function GET({site}) {
  const pages = ['/', '/faq/', '/guides/', ...guides.map(({slug}) => '/guides/' + slug + '/')];
  const urls = pages.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n', {
    headers: {'Content-Type':'application/xml; charset=utf-8'},
  });
}
