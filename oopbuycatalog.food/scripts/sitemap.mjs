import { readdirSync, writeFileSync } from 'node:fs'

const origin = 'https://oopbuycatalog.food'
const files = readdirSync('dist', {recursive: true})
const pages = files.filter(file => file === 'index.html' || file.endsWith('/index.html')).sort()
const urls = pages.map(file => new URL('/' + file.slice(0, -'index.html'.length), origin))
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => '  <url><loc>' + url.href + '</loc></url>').join('\n') + '\n</urlset>\n')
