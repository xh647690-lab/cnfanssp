import { guides } from '../guides.js'

export function GET({ site }) {
  const routes = ['', 'categories/', 'faq/', 'guides/', ...guides.map(([slug]) => 'guides/' + slug + '/')]
  const urls = ['', 'zh/', 'es/'].flatMap(locale =>
    routes.map(route => '<url><loc>' + new URL(locale + route, site) + '</loc></url>')
  )
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
