import { load } from 'cheerio'

export const origin = 'https://www.cnfanssp.com'
export const register = 'https://www.superbuy.com/en/page/register/'
const sourceUrl = value => {
  if (!value) return null
  const url = new URL(value, origin)
  return url.origin === origin ? url.href : null
}

async function page(path) {
  const res = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(25000) })
  if (!res.ok) throw new Error(`CNFansSP returned ${res.status} for ${path}`)
  return load(await res.text())
}

async function readPreview() {
  const [$, detail] = await Promise.all([page('/'), page('/AllProducts/6667.html')])
  const categories = $('a.category-item').toArray().flatMap(element => {
    const url = sourceUrl($(element).attr('href'))
    const name = $(element).find('h3').text().trim()
    return url && name ? [{ name, url }] : []
  })
  const products = $('.featured-products .product-card').slice(0, 9).toArray().flatMap(element => {
    const card = $(element)
    const name = card.find('h3').text().trim()
    const image = sourceUrl(card.find('img').attr('data-src'))
    const url = sourceUrl(card.find('a.product-title').attr('href'))
    const price = card.find('.product-price').text().trim()
    return name && image && url ? [{ name, url, image, price }] : []
  })
  const url = sourceUrl('/AllProducts/6667.html')
  const sample = products.find(product => product.url === url)
  const purchase = detail('a.platform-option').toArray().map(a => detail(a).attr('href'))
    .find(href => href?.startsWith('https://www.superbuy.com/en/page/buy/'))
  const id = detail('.product-id').text().match(/\d+/)?.[0]
  const feature = purchase && id === '7632511460' ? {
    name: detail('h1').first().text().trim(),
    image: sourceUrl(detail('meta[property="og:image"]').attr('content')),
    price: sample?.price,
    url,
    purchase,
    id
  } : null
  if (!categories.length || !products.length || !feature?.image || !feature.name) {
    throw new Error('The CNFansSP catalog or Jersey-60 preview listing could not be parsed.')
  }
  return { categories, products: products.filter(product => product.url !== url), feature }
}

let preview
export function getCatalog() {
  return preview ??= readPreview()
}
