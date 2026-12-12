import { guides } from '../editorial.js';

export function GET({site}) {
  const pages = ['/', '/catalog/', '/categories/', '/faq/', '/guides/', '/register/',
    ...guides.map(({slug}) => `/guides/${slug}/`)];
  const entries = pages.map(path => `<url><loc>${new URL(path, site)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
  return new Response(xml, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
}
