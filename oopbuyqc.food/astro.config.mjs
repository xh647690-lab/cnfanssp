import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://oopbuyqc.food',
  trailingSlash: 'always',
  integrations: [{
    name: 'site-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const { writeFile } = await import('node:fs/promises');
        const urls = pages.map(({ pathname }) => new URL(pathname, 'https://oopbuyqc.food/').href);
        const entries = urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n');
        await writeFile(new URL('sitemap.xml', dir), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n');
      },
    },
  }],
});
