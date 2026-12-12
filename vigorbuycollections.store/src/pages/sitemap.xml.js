import { catalog } from '../lib/catalog.mjs';
import { guides } from '../lib/editorial.mjs';
import { catalogPage, productsPerPage, routes } from '../lib/routes.mjs';

export async function GET({ site }) {
  const { products } = await catalog;
  const pageCount = Math.ceil(products.length / productsPerPage);
  const paths = [
    ...Object.values(routes),
    ...Array.from({ length: pageCount - 1 }, (_, index) => catalogPage(index + 2)),
    ...guides.map(({ slug }) => `${routes.articles}${slug}/`),
  ];
  const entries = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
