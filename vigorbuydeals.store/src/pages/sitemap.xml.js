import { faq, faqPageSize, guides } from '../lib/editorial.mjs';

export function GET({ site }) {
  const faqPages = Array.from({ length: Math.ceil(faq.length / faqPageSize) - 1 }, (_, i) => '/faq/' + (i + 2) + '/');
  const urls = [
    '/', '/catalog/', '/categories/', '/faq/', ...faqPages, '/guides/',
    ...guides.map(guide => '/guides/' + guide.slug + '/'),
  ];
  const entries = urls.map(path => '  <url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>'].join('\n') + '\n',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
