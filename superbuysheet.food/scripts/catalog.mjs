import { execFileSync } from 'node:child_process'
import { load } from 'cheerio'

export const origin = 'https://www.cnfanssp.com'
function readPage(path) {
  return load(execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '20', new URL(path, origin).href], { encoding: 'utf8' }))
}
function sourceUrl(path) {
  if (!path) throw new Error('CNFansSP is missing a catalog URL')
  const url = new URL(path, origin)
  if (url.origin !== origin) throw new Error('Unexpected catalog origin')
  return url.href
}

const home = readPage('/')
export const categories = home('.category-grid .category-item').map((_, item) => ({
  title: home(item).find('h3').text().trim(),
  url: sourceUrl(home(item).attr('href')),
})).get()
export const featured = readPage('/AllProducts/6667.html')
const buy = featured('a').filter((_, link) => featured(link).attr('href')?.startsWith('https://www.superbuy.com/en/page/buy/')).first().attr('href')
export const purchase = new URL(buy).href
export const itemId = new URL(purchase).searchParams.get('url')?.match(/itemID=(\d+)/)?.[1]
if (!itemId || !categories.length) throw new Error('CNFansSP catalog data was not found')
export const products = home('.products-carousel .product-card').slice(0, 5).map((_, item) => {
  const card = home(item)
  return {
    title: card.find('h3').text().trim(),
    url: sourceUrl(card.find('a.product-image').attr('href')),
    image: sourceUrl(card.find('img').attr('data-src')),
  }
}).get()
if (products.length < 5) throw new Error('CNFansSP returned too few products')
if (!products.some(item => item.url.endsWith('/6667.html'))) {
  const img = featured('img').filter((_, image) => featured(image).attr('alt') === featured('h1').first().text().trim()).first()
  products.unshift({ title: featured('h1').first().text().trim(), url: sourceUrl('/AllProducts/6667.html'), image: sourceUrl(img.attr('data-src') ?? img.attr('src')) })
}
export const sample = products.find(item => item.url.endsWith('/6667.html'))
export const recent = products.filter(item => item !== sample).slice(0, 4)
