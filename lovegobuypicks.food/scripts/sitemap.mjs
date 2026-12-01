import { readdir, writeFile } from 'node:fs/promises';

const origin = 'https://lovegobuypicks.food';
const files = await readdir('dist', { recursive: true });
const pages = files.filter(file => file.endsWith('index.html')).sort();
const urls = pages.map(file => `<url><loc>${origin}/${file.slice(0, -'index.html'.length)}</loc></url>`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
