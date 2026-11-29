import { articles, faqs } from './editorial.mjs'
import { languages, urlFor } from './locale.mjs'

const pages = [
  '', 'catalog', 'categories', 'guide',
  'faq', ...Array.from({length: Math.ceil(faqs.length / 6) - 1}, (_, i) => 'faq/page/' + (i + 2)),
  'articles', 'articles/page/2', ...articles.map(article => 'articles/' + article.slug)
]

export const routes = Object.keys(languages).flatMap(locale =>
  pages.map(path => ({ locale, path, url: urlFor(locale, path) }))
)
