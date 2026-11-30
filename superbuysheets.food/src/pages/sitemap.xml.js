import { articles } from '../editorial.mjs'

export function GET() {
  const origin = 'https://superbuysheets.food'
  const paths = ['', 'categories/', 'how-to-buy/', 'faq/', 'articles/', ...articles.map(article => 'articles/' + article.slug + '/')]
  const entries = paths.flatMap(path => ['', 'zh/'].map(locale => '<url><loc>' + origin + '/' + locale + path + '</loc></url>'))
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  })
}
