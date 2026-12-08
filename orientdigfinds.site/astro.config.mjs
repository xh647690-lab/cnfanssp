import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

const site = 'https://orientdigfinds.site';

export default defineConfig({
  site,
  integrations: [{
    name: 'production-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const urls = pages
          .map(({ pathname }) => new URL('/' + pathname, site).href)
          .sort();
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
        await writeFile(new URL('sitemap.xml', dir), xml);
      },
    },
  }],
});
