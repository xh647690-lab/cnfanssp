import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const origin = 'https://www.cnfanssp.com'
const html = execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '20', '--retry', '2', origin + '/AllProducts/6667.html'], { encoding: 'utf8' })
const products = [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[^>]+alt="([^"]+)"[\s\S]*?class="product-price">([\d.]+)</g)]
  .slice(0, 6).map(([, path, photo, title, price]) => ({ url: origin + path, image: origin + photo, title, price }))
const buy = html.match(/href="(https:\/\/oopbuy\.com\/product\/weidian\/7632511460[^"]*)"/)?.[1]
const logo = html.match(/data-src="(\/[^"]+\/oopbuy\.webp)" alt="Oopbuy Link"/)?.[1]
if (products.length < 6 || !buy || !logo) throw new Error('CNFansSP catalog markup changed')
writeFileSync(new URL('../src/catalog.json', import.meta.url), JSON.stringify({ origin, products, buy, logo: origin + logo }))
