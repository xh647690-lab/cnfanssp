import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

export const origin = 'https://www.cnfanssp.com'
const html = process.env.CNFANSSP_HTML
  ? readFileSync(process.env.CNFANSSP_HTML, 'utf8')
  : execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '35', origin], { encoding: 'utf8' })
const absolute = path => new URL(path, origin).href
export const categories = Array.from(html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g), ([, href, title]) => ({ href: absolute(href), title }))
export const products = Array.from(html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]*>[\s\S]*?<h3>([^<]+)<\/h3>[\s\S]*?<div class="product-price">([^<]+)<\/div>/g), ([, href, image, title, price]) => ({ href: absolute(href), image: absolute(image), title, price }))
if (!categories.length || !products.length) throw new Error('CNFansSP did not return the expected catalog')
