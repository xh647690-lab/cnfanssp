import { articles } from '../content.mjs';
export function GET({site}) {
  const pages = ['','catalog/','categories/','faq/','faq/2/','faq/3/','articles/',...articles.map(([slug]) => 'articles/'+slug+'/')];
  const urls = pages.map(path => '<url><loc>'+new URL(path,site)+'</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
}
