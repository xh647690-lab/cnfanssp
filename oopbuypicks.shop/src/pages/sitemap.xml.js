import { languages } from '../catalog.mjs';
import { guides } from '../guides.mjs';
export function GET({site}) {
  const routes = ['', 'categories', 'catalog', 'faq', 'guides', ...guides.map(item => 'guides/' + item.slug)];
  const urls = Object.keys(languages).flatMap(lang => routes.map(route => {
    const path = [lang === 'en' ? '' : lang, route].filter(Boolean).join('/');
    return '<url><loc>' + new URL(path ? path + '/' : '/', site).href + '</loc></url>';
  }));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {headers:{'Content-Type':'application/xml'}});
}
