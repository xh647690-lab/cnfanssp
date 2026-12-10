import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const origin = 'https://www.cnfanssp.com'
const html = execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '20', origin], { encoding: 'utf8' })
const categories = Array.from(html.matchAll(/<a href="([^"]+)" class="category-item glass-card">[\s\S]*?<h3>([^<]+)<\/h3>/g),
  ([, href, name]) => ({href: new URL(href, origin).href, name}))
const products = Array.from(html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)"[^>]*>[\s\S]*?<div class="product-price">([^<]+)<\/div>/g),
  ([, href, image, name, price]) => ({
    href: new URL(href, origin).href,
    image: new URL(image, origin).href,
    name,
    price: price.trim()
  }))
if (categories.length !== 10 || products.length < 12) throw new Error('Incomplete CNFansSP catalog response')
const detail = execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '20', new URL('/AllProducts/6667.html', origin).href], { encoding: 'utf8' })
if (!detail.includes('7632511460')) throw new Error('The featured listing no longer matches item 7632511460')
const featured = products.find(product => new URL(product.href).pathname === '/AllProducts/6667.html')
if (!featured) throw new Error('The CNFansSP catalog is missing the featured product')
writeFileSync(new URL('../src/catalog.json', import.meta.url), JSON.stringify({categories, products, featured}, null, 2))
