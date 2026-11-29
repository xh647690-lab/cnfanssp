import { routes } from '../routes.mjs'

export function GET({site}) {
  const entries = routes.filter(route => route.locale === 'en')
    .map(route => `<url><loc>${new URL(route.url, site)}</loc></url>`)
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`, {
    headers: {'Content-Type': 'application/xml; charset=utf-8'}
  })
}
