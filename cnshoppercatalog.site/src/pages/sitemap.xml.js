import {articles} from '../content.mjs';

export function GET({site}) {
  const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/',
    ...articles.map(([slug]) => `/guides/${slug}/`)];
  const entries = paths.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, '</urlset>'].join('\n');
  return new Response(xml, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
}
