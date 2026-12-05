import {copyFile, mkdir, readFile, writeFile} from 'node:fs/promises';

const target = new URL('./dist/server/', import.meta.url);
await mkdir(target, {recursive:true});
const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
for (const file of ['catalog.mjs','brand.mjs','pages.mjs','editorial.mjs','nav.mjs','locale-text.mjs','translations.mjs','seo.mjs']) {
  await copyFile(new URL(file, import.meta.url), new URL(file,target));
}
await writeFile(new URL('index.js',target), `
import {catalogResponse} from './catalog.mjs';
import {renderPage} from './pages.mjs';
import {logo, icon} from './brand.mjs';
import {seoResponse} from './seo.mjs';

const page = ${JSON.stringify(html)};
export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === '/catalog.json') return catalogResponse();
    if (['/robots.txt','/sitemap.xml'].includes(url.pathname)) return seoResponse(url.pathname);
    if (url.pathname === '/brand-logo.svg') return new Response(logo,{headers:{'Content-Type':'image/svg+xml; charset=utf-8'}});
    if (url.pathname === '/favicon.png' || url.pathname === '/favicon.ico') return new Response(Uint8Array.from(atob(icon),char => char.charCodeAt(0)),{headers:{'Content-Type':'image/png'}});
    const measurementId = env.GA4_MEASUREMENT_ID;
    const track = url.hostname === 'joyagoofinds.mom' && /^G-[A-Z0-9]+$/.test(measurementId || '');
    const analytics = track
      ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + measurementId + '");</script>'
      : '';
    const body = renderPage(url, page.replace('</head>', analytics + '</head>'));
    if (!body) return new Response('Not found', {status:404});
    return new Response(body, {headers:{
      'Content-Type':'text/html; charset=utf-8'
    }});
  }
};
`);
