import { locales, sections, sitePath } from '../routes.js';

export function GET({site}) {
  const urls = sections.flatMap(section => locales.map(lang => {
    const path = sitePath(lang, section);
    return new URL(path ? path + '/' : '/', site).href;
  }));
  const entries = urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
    headers:{'Content-Type':'application/xml; charset=utf-8'},
  });
}
