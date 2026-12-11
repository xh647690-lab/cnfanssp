import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

export const main = 'https://www.cnfanssp.com'
const exec = promisify(execFile)

const decode = value => value.replace(/&(amp|quot|lt|gt|#39);/g, entity => ({
  '&amp;': '&', '&quot;': '"', '&lt;': '<', '&gt;': '>', '&#39;': "'",
}[entity]))

export async function loadCatalog() {
  let html
  try {
    const response = await fetch(main, { signal: AbortSignal.timeout(6000) })
    if (!response.ok) throw new Error(`CNFansSP returned ${response.status}`)
    html = await response.text()
  } catch {
    const result = await exec('curl', ['-fsSL', '--max-time', '20', main], { maxBuffer: 1_000_000 })
    html = result.stdout
  }

  const categories = Array.from(html.matchAll(
    /href="(https:\/\/www\.cnfanssp\.com\/[\w-]+\/)" class="category-item glass-card"/g,
  ), ([, href]) => ({ href }))

  const products = Array.from(html.matchAll(
    /href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[^>]*>[\s\S]*?<h3>([^<]+)<\/h3>[\s\S]*?class="product-price">\s*([\d.]+)\s*</g,
  ), ([, path, image, name, price]) => ({
    path,
    href: new URL(path, main).href,
    image: new URL(image, main).href,
    name: decode(name),
    price,
  }))

  if (!categories.length || !products.length) {
    throw new Error('CNFansSP returned no readable categories or product cards.')
  }
  return { categories, products }
}
