import { articles } from '../editorial.mjs'

export function GET({ site }) {
  const catalog = ['', 'categories/', 'latest/']
  const localized = ['', 'zh/', 'es/', 'de/', 'fr/'].flatMap(language =>
    catalog.map(page => language + page),
  )
  const paths = [...localized, 'faq/', 'articles/', ...articles.map(article => 'articles/' + article.slug + '/')]
  const urls = paths.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('')
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
