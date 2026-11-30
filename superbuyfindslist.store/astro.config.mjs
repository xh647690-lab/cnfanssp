import { defineConfig } from 'astro/config';

const site = 'https://superbuyfindslist.store';
const measurementId = 'G-M84DF8N4SC';

export default defineConfig({
  site,
  integrations: [{
    name: 'site-analytics',
    hooks: {
      'astro:config:setup': ({ injectScript }) => {
        injectScript('head-inline', `
          if (location.origin === ${JSON.stringify(site)}) {
            window.dataLayer = window.dataLayer || [];
            function gtag() { window.dataLayer.push(arguments); }
            gtag('js', new Date());
            gtag('config', ${JSON.stringify(measurementId)}, { page_location: location.origin + location.pathname });
            const tag = document.createElement('script');
            tag.async = true;
            tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ${JSON.stringify(measurementId)};
            document.head.append(tag);
          }
        `);
      },
    },
  }],
});
