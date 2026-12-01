const origin = 'https://www.cnfanssp.com'
const response = await fetch(origin, { signal: AbortSignal.timeout(15000) })
if (!response.ok) throw new Error(`CNFansSP returned ${response.status}`)
const html = await response.text()
export const categories = Array.from(
  html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g),
  ([, href, name]) => ({ href: new URL(href, origin).href, name })
)
export const products = Array.from(
  html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)"[\s\S]*?<div class="product-price">\s*([^<]+)</g),
  ([, href, image, name, price]) => ({
    href: new URL(href, origin).href,
    image: new URL(image, origin).href,
    name,
    price: price.trim()
  })
).slice(0, 8)
if (categories.length < 5 || products.length < 4) throw new Error('CNFansSP catalog markup changed')
