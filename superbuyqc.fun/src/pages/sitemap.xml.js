import { guides } from '../editorial.mjs';

export function GET() {
  const site = 'https://superbuyqc.fun';
  const routes = ['', 'catalog/', 'categories/', 'faq/', 'articles/',
    ...guides.map(([slug]) => `articles/${slug}/`),
    ...['zh-cn', 'es'].flatMap(locale => ['', 'catalog/', 'categories/'].map(path => locale + '/' + path)),
  ];
  const entries = routes.map(path => `  <url><loc>${site}/${path}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
