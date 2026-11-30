import { articles } from '../lib/editorial.mjs'
import { languages } from '../lib/labels.mjs'

export function GET({ site }) {
  const paths = Object.keys(languages).flatMap(code => {
    const prefix = code === 'en' ? '/' : '/' + code + '/'
    return ['', 'catalog/', 'categories/'].map(page => prefix + page)
  })
  paths.push('/faq/', '/articles/', ...articles.map(article => '/articles/' + article.slug + '/'))
  const entries = paths.map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>')
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
