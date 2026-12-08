import { execFileSync } from 'node:child_process'
import { decode } from 'he'

export const origin = 'https://www.cnfanssp.com'
export const listing = origin + '/AllProducts/'
export const detail = listing + '6667.html'
export const register = 'https://orientdig.com/register'

function read(url) {
  return execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '20', url], {encoding:'utf8'})
}

export function loadCatalog() {
  const home = read(origin)
  const item = read(detail)
  const products = Array.from(home.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="(\/uploads\/[^"]+)"[^>]*alt="([^"]+)"[\s\S]*?<div class="product-price">([\d.]+)<\/div>/g), ([,path,image,name,price]) => ({
    href: origin + path, image: origin + image, name: decode(name), price
  }))
  const featured = products.find(product => product.href === detail)
  const link = item.match(/href="(https:\/\/orientdig\.com\/product\/\?[^"]*\b7632511460\b[^"]*)"/i)?.[1]
  if (!featured || !link || products.length < 4) throw new Error('CNFansSP catalogue or purchase link unavailable')
  const purchase = new URL(decode(link))
  purchase.searchParams.delete('ref')
  return { featured, products: products.slice(0, 12), buy: purchase.href }
}
