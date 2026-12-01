import { locales, localizedRoutes, routes, routePath } from '../lib/routes.mjs'

export function GET({ site }) {
  const paths = routes.map(route => routePath(route))
  for (const locale of locales.slice(1)) {
    paths.push(...localizedRoutes.map(route => routePath(route, locale)))
  }

  const entries = paths.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n')
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  )
}
