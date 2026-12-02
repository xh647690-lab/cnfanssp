import { execFileSync } from 'node:child_process'
export const origin = 'https://www.cnfanssp.com'
export const jersey = origin + '/AllProducts/6667.html'

export function readCatalog() {
  const html = execFileSync('curl', ['-fsSL', '--max-time', '25', origin + '/AllProducts/'], { encoding: 'utf8' })
  const categories = [...html.matchAll(/window\.location\.href='(\/[^']+\/)'">\s*<span class="btn-text">([^<]+)<\/span>/g)]
    .slice(1).map(([, path, name]) => ({ url: origin + path, name }))
  const products = [...html.matchAll(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[^>]*>\s*<\/a>\s*<div class="product-info">\s*<h3 class="product-name">([^<]+)<\/h3>/g)]
    .slice(0, 6).map(([, path, image, name]) => ({ url: origin + path, image: origin + image, name: name.trim() }))
  if (!categories.length || !products.length) throw new Error('CNFansSP catalog markup could not be read')
  return { categories, products }
}
