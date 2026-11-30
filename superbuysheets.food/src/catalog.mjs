import { load } from 'cheerio'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

export const origin = 'https://www.cnfanssp.com'
const featuredPath = '/AllProducts/6667.html'
const curl = promisify(execFile)
async function read(path) {
  const { stdout } = await curl('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '25', '--retry', '1', origin + path])
  return load(stdout)
}
const url = (value, base = origin) => value && new URL(value, base).href

export const catalog = (async () => {
  const [home, detail] = await Promise.all([read('/'), read(featuredPath)])
  const categories = home('a.category-item').map((_, item) => ({
    name: home(item).find('h3').text().trim(), href: url(home(item).attr('href'))
  })).get()
  const products = home('.products-carousel .product-card').slice(0, 8).map((_, item) => {
    const card = home(item)
    const href = url(card.find('.product-title').attr('href'))
    return { href, image: url(card.find('img').attr('data-src')), name: card.find('h3').text().trim(), price: card.find('.product-price').text().trim() }
  }).get()
  const featured = products.find(product => product.href === origin + featuredPath)
  const buy = detail('a.platform-option[href^="https://www.superbuy.com/en/page/buy/"]').attr('href')
  const itemID = buy && new URL(new URL(buy).searchParams.get('url')).searchParams.get('itemID')
  if (!featured || itemID !== '7632511460' || !categories.length || products.some(product => !product.image)) throw new Error('CNFansSP catalog structure changed')
  return { categories, products, featured, buy, itemID }
})()
