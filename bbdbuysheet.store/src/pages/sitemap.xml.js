import { articles } from '../lib/editorial.mjs';

export const GET = ({ site }) => {
  const paths = ['/', '/categories/', '/spreadsheet/', '/faq/', '/guides/',
    ...articles.map(article => '/guides/' + article.slug + '/')];
  const entries = paths.map(path => '  <url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, '</urlset>', '',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
