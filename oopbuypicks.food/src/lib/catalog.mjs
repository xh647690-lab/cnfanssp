import { execFileSync } from 'node:child_process'

export const origin = 'https://www.cnfanssp.com'
export const registration = 'https://oopbuy.com/register'
const detailPath = '/AllProducts/6667.html'

function readSource(path) {
  return execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--retry', '2',
    '--max-time', '20', new URL(path, origin).href], { encoding: 'utf8', maxBuffer: 2_000_000 })
}

const home = readSource('/')
const safeURL = (path) => {
  const url = new URL(path, origin)
  if (url.origin !== origin) throw new Error('Unexpected catalog source')
  return url.href
}
export const products = [...home.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)"[^>]*alt="([^"]*)"/gi)]
  .map(([, href, image, title]) => ({ title, image: safeURL(image), href: safeURL(href) }))
export const featured = products.find(product => product.href === safeURL(detailPath))
const detail = readSource(detailPath)
const buy = detail.match(/https:\/\/oopbuy\.com\/product\/weidian\/7632511460\?inviteCode=[A-Za-z0-9]+/)
if (!featured || !buy) throw new Error('Missing featured product or source purchase link')
export const purchase = buy[0]
export const categories = [...home.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
  .map(([, href, title]) => ({ href: safeURL(href), title }))
if (!categories.length || products.length < 6) throw new Error('Incomplete CNFansSP catalog: ' + categories.length + ' categories, ' + products.length + ' products')
