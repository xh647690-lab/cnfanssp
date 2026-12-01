import { readdir, writeFile } from 'node:fs/promises';

const origin = 'https://super-buy-sheets.fun';
const files = await readdir('dist', { recursive: true });
const paths = files.filter(file => /(^|\/)index\.html$/.test(file))
 .map(file => '/' + file.slice(0, -'index.html'.length))
 .filter(path => !/^\/(de|es|fr)\/(faq|articles)\//.test(path))
 .sort();
const entries = paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n');
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);
