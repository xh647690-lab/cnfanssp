import { readdirSync, writeFileSync } from 'node:fs'
import { dirname, relative } from 'node:path'
import config from '../astro.config.mjs'

const urls = readdirSync('dist', { recursive: true })
  .filter(path => path === 'index.html' || path.endsWith('/index.html'))
  .map(path => new URL(relative('.', dirname(path)) + '/', config.site).href)
  .sort()

writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n') + '\n</urlset>\n')
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', config.site)}\n`)
console.log(`Sitemap: ${urls.length} URLs`)
