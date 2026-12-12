import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { editorialStrings, editorialVersion, translatedEditorialLocales } from './src/lib/editorial.mjs';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};
const dist = new URL('./dist/', import.meta.url);
for (const locale of translatedEditorialLocales) {
  const data = JSON.parse(await readFile(new URL('locales/' + editorialVersion + '/' + locale + '.json', dist), 'utf8'));
  if (!Array.isArray(data) || data.length !== editorialStrings.length ||
      data.some(text => typeof text !== 'string' || !text.trim())) {
    throw new Error('Incomplete editorial localization for ' + locale);
  }
}
const assets = {};
for (const filename of await readdir(dist, { recursive: true })) {
  const extension = filename.slice(filename.lastIndexOf('.'));
  if (!Object.hasOwn(types, extension)) continue;
  if (filename.startsWith('server/') || filename.startsWith('.openai/')) continue;
  const body = await readFile(new URL(filename, dist));
  const path = '/' + (filename.endsWith('index.html') ? filename.slice(0, -'index.html'.length) : filename);
  const binary = extension === '.png' || extension === '.ico';
  assets[path] = [body.toString(binary ? 'base64' : 'utf8'), types[extension], binary];
}
const catalog = await readFile(new URL('./src/lib/catalog.mjs', import.meta.url), 'utf8');
const worker = `
${catalog}
const assets = ${JSON.stringify(assets)};
export default {
  async fetch(request, env = {}) {
    if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, {status: 405, headers: {Allow: 'GET, HEAD'}});
    const url = new URL(request.url);
    const path = url.pathname;
    const production = url.hostname === 'bbdbuysheet.store';
    const robots = production ? {} : { 'X-Robots-Tag': 'noindex, nofollow' };
    if (path === '/api/catalog') {
      const catalog = await catalogResponse();
      const headers = new Headers(catalog.headers);
      headers.set('X-Robots-Tag', 'noindex');
      return new Response(request.method === 'HEAD' ? null : catalog.body, { status: catalog.status, headers });
    }
    if (!path.endsWith('/') && Object.hasOwn(assets, path + '/')) {
      url.pathname += '/';
      return Response.redirect(url, 308);
    }
    if (!Object.hasOwn(assets, path)) return new Response(null, {status: 404, headers: robots});
    const [body, type, binary] = assets[path];
    let content = binary ? Uint8Array.from(atob(body), char => char.charCodeAt(0)) : body;
    const measurementId = env.GA4_MEASUREMENT_ID;
    if (production && type.startsWith('text/html') && /^G-[A-Z0-9]{6,16}$/.test(measurementId ?? '')) {
      const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId + '"></script>' +
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + measurementId + '");</script>';
      content = content.replace('</head>', tag + '</head>');
    }
    return new Response(request.method === 'HEAD' ? null : content, {
      headers: { ...robots, 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' },
    });
  },
};
`;
await mkdir(new URL('./server/', dist), { recursive: true });
await writeFile(new URL('./server/index.js', dist), worker);
