import { mkdir, readFile, readdir } from 'node:fs/promises';
import { build } from 'esbuild';

const textTypes = {'.js':'text/javascript','.css':'text/css','.html':'text/html'};
const assets = {};
for (const file of await readdir('dist', {recursive:true})) {
  if (file === 'index.html' || file.endsWith('/index.html')) {
    assets['/' + file.slice(0,-10)] = [textTypes['.html'], await readFile('dist/' + file,'utf8')];
  }
}
for (const [name, type] of Object.entries({'app.js':'.js','i18n.js':'.js','site.css':'.css','bbdbuy-logo.png':'image/png','favicon.ico':'image/x-icon'})) {
  const charset = textTypes[type];
  assets['/' + name] = charset
    ? [charset, await readFile('dist/' + name,'utf8')]
    : [type, (await readFile('dist/' + name)).toString('base64'), true];
}
const siteOrigin = 'https://bbdbuypicks.store';
const paths = Object.keys(assets).filter(path => assets[path][0] === 'text/html').sort();
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  paths.map(path => '<url><loc>' + siteOrigin + path + '</loc></url>').join('') + '</urlset>';
const server = `
import { catalog } from './catalog.mjs';
const assets = ${JSON.stringify(assets)};
const siteOrigin = ${JSON.stringify(siteOrigin)};
const sitemap = ${JSON.stringify(sitemap)};
export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const {pathname} = url;
    const production = url.origin === siteOrigin;
    const headers = {'X-Content-Type-Options':'nosniff'};
    if (!production) headers['X-Robots-Tag'] = 'noindex, nofollow';
    if (pathname === '/robots.txt') {
      const rules = production
        ? 'User-agent: *\\nAllow: /\\nDisallow: /api/\\nSitemap: ' + siteOrigin + '/sitemap.xml\\n'
        : 'User-agent: *\\nDisallow: /\\n';
      return new Response(rules, {headers:{...headers,'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (pathname === '/sitemap.xml') {
      return new Response(sitemap, {headers:{...headers,'Content-Type':'application/xml; charset=utf-8'}});
    }
    if (pathname === '/api/catalog') {
      try {
        return Response.json(await catalog(), {headers:{...headers,'Cache-Control':'public, max-age=60'}});
      } catch {
        return Response.json({error:'Upstream unavailable'}, {status:503,headers:{...headers,'Cache-Control':'no-store'}});
      }
    }
    if (!Object.hasOwn(assets, pathname)) {
      if (Object.hasOwn(assets, pathname + '/')) {
        url.pathname += '/';
        return Response.redirect(url, 308);
      }
      return new Response('Not found', {status:404,headers});
    }
    const [type, data, binary] = assets[pathname];
    let body = binary ? Uint8Array.from(atob(data), character => character.charCodeAt(0)) : data;
    if (production && type === 'text/html') {
      const measurementId = env.GA4_MEASUREMENT_ID;
      const canonical = '<link rel="canonical" href="' + siteOrigin + pathname + '">';
      let tracking = '';
      if (/^G-[A-Z0-9]+$/.test(measurementId ?? '')) {
        tracking = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId +
          '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
          'gtag("js",new Date());gtag("config",' + JSON.stringify(measurementId) + ');</script>';
      }
      body = body.replace('</head>', canonical + tracking + '</head>');
    }
    return new Response(body, {headers:{...headers,'Content-Type':binary ? type : type + '; charset=utf-8'}});
  }
};
`;
await mkdir('dist/server', {recursive:true});
await build({
  stdin: {contents:server, resolveDir:'worker', sourcefile:'worker-entry.js'},
  bundle: true,
  format: 'esm',
  outfile: 'dist/server/index.js',
});
