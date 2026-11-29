import { execFileSync } from 'node:child_process'
export const origin = 'https://www.cnfanssp.com'
export const details = origin + '/AllProducts/6667.html'
const read = (path) => execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '20', origin + path], {encoding:'utf8'})
const html = read('/AllProducts/')
const detail = read('/AllProducts/6667.html')
const absolute = (path) => new URL(path, origin).href
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>')
export const products = [...html.matchAll(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)" alt="([^"]+)"[\s\S]*?class="product-price">([^<]+)</g)].slice(0,8).map(([,url,image,name,price]) => ({url:absolute(url), image:absolute(image), name:decode(name), price:decode(price)}))
export const categories = [...html.matchAll(/class="filter-btn[^"]*" onclick="window.location.href='(\/[^']+)'">\s*<span class="btn-text">([^<]+)</g)].map(([,path,name]) => ({url:absolute(path),name}))
export const featured = products.find(product => product.url === details)
const buyLink = [...detail.matchAll(/href="([^"]+)"[^>]*>/g)].map(([,url])=>decode(url)).find(url => /^https:\/\/www\.superbuy\.com\/en\/page\/buy\//.test(url))
if (!featured || !categories.length || !buyLink || !decodeURIComponent(buyLink).includes('7632511460')) throw new Error('Expected catalog entries missing from CNFansSP')
export const buy = buyLink
export const register = 'https://login.superbuy.com/?type=register&ref=https%3A%2F%2Fwww.superbuy.com%2Fen%2F'
