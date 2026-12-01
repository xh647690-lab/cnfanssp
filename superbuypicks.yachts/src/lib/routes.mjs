import { articles } from './guides.mjs'

export const locales = ['en', 'zh', 'de', 'es', 'fr']
export const localizedRoutes = ['', 'categories', 'spreadsheet']
export const routes = [...localizedRoutes, 'faq', 'articles', ...articles.map(({ slug }) => 'articles/' + slug)]

export function routePath(route, lang = 'en') {
  const segments = [lang === 'en' ? '' : lang, route].filter(Boolean)
  return segments.length ? '/' + segments.join('/') + '/' : '/'
}
