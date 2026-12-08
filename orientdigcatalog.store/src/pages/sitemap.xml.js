import { guides, faq, faqPageSize, faqPage } from '../editorial.mjs';

export function GET() {
  const pages = ['/', '/catalog/', '/categories/', '/guides/'];
  for (let page = 1; page <= Math.ceil(faq.length / faqPageSize); page++) {
    pages.push(faqPage(page));
  }
  for (const guide of guides) pages.push(`/guides/${guide.slug}/`);
  const urls = pages.map(page => `  <url><loc>https://orientdigcatalog.store${page}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
}
