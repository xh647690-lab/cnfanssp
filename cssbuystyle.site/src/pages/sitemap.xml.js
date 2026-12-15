import {faqs, guides} from '../lib/content.mjs';

export function GET({site}) {
  const faqPages = [...new Set(faqs.map(faq => faq.page))].slice(1);
  const routes = [
    '/', '/catalog/', '/categories/', '/faq/', '/guides/', '/register/',
    ...faqPages.map(page => `/faq/${page}/`),
    ...guides.map(guide => `/guides/${guide.slug}/`)
  ];

  const urls = routes.map(route => `  <url><loc>${new URL(route, site)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {headers: {'Content-Type':'application/xml; charset=utf-8'}});
}
