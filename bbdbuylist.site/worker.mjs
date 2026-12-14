const main = 'https://www.cnfanssp.com';
const detailPattern = /^\/AllProducts\/\d+\.html$/i;

// Source links observed on CNFansSP /AllProducts/. Images still load directly from CNFansSP.
const observedLinks = [
  [6676, 'Electronics-1', '20260802/1-260P2105302546.jpg'],
  [6675, 'Sweatshirts-1', '20260622/1-26062210434O09.gif'],
  [6674, 'Other Stuff-1', '20260622/1-260622104102I7.webp'],
  [6673, 'shoes-1', '20260529/1-26052913233NI.webp'],
  [6672, 'Shorts-1', '20260529/1-26052913212RY.webp'],
  [6671, 'Shorts-1', '20260512/1-26051211134T20.webp'],
  [6670, 'Sweatshirts-1', '20260512/1-260512105I5203.webp'],
  [6669, 'Pants/Shorts-1', '20260506/1-260506104514J0.webp'],
  [6668, 'Sweatshirts-1', '20260506/1-26050610431M04.webp'],
  [6667, 'Jersey-60', '20260430/1-26043021142K50.jpg'],
  [6666, 'Jersey-59', '20260430/1-260430211425539.jpg'],
  [6665, 'Jersey-58', '20260430/1-260430211423422.jpg'],
].map(([id, name, file]) => ({
  href: main + '/AllProducts/' + id + '.html',
  name,
  image: main + '/uploads/allimg/' + file,
}));

function sourceUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value, main);
    if (!['cnfanssp.com', 'www.cnfanssp.com'].includes(url.hostname) || url.port || url.username || url.password) return null;
    if (!['https:', 'http:'].includes(url.protocol)) return null;
    url.protocol = 'https:';
    return url;
  } catch {
    return null;
  }
}

function productImage(element) {
  for (const attribute of ['data-original', 'data-src', 'data-lazy-src', 'src']) {
    const url = sourceUrl(element.getAttribute(attribute));
    if (url && url.pathname.startsWith('/uploads/')) return url.href;
  }
  return '';
}

async function getCatalog() {
  const response = await fetch(main + '/AllProducts/', {
    headers: { Accept: 'text/html' },
    signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new Error('CNFansSP returned HTTP ' + response.status);
  const products = new Map();
  let current;
  const rewriter = new HTMLRewriter()
    .on('a.product-image[href]', { element(element) {
      const link = sourceUrl(element.getAttribute('href'));
      current = link && detailPattern.test(link.pathname) ? main + link.pathname : '';
      element.onEndTag(() => { current = ''; });
    } })
    .on('a.product-image img', { element(element) {
      if (!current || products.size >= 12 || products.has(current)) return;
      const name = element.getAttribute('alt')?.trim();
      if (name) products.set(current, { href: current, name, image: productImage(element) });
    } });
  await rewriter.transform(response).arrayBuffer();
  if (!products.size) throw new Error('No product cards found');
  return [...products.values()];
}

function redirectSearch(searchParams) {
  const query = (searchParams.get('q') || '').trim().slice(0, 160);
  if (!query) return Response.redirect(main + '/AllProducts/', 302);
  const target = new URL('/search.html', main);
  target.searchParams.set('keywords', query);
  target.searchParams.set('channelid', '2');
  return Response.redirect(target, 302);
}

export default {
  async fetch(request, env = {}) {
    const { pathname, searchParams } = new URL(request.url);
    if (pathname === '/api/catalog') {
      try {
        const items = await getCatalog();
        return Response.json({ items, cached: false }, { headers: { 'Cache-Control': 'public, max-age=120', 'X-Robots-Tag': 'noindex' } });
      } catch (error) {
        console.warn('CNFansSP catalog:', error.message);
        return Response.json({ items: observedLinks, cached: true }, { headers: { 'Cache-Control': 'public, max-age=20', 'X-Robots-Tag': 'noindex' } });
      }
    }
    if (pathname === '/search') return redirectSearch(searchParams);
    if (pathname === '/robots.txt') return new Response(robots, { headers: { 'Content-Type': 'text/plain;charset=UTF-8' } });
    if (pathname === '/sitemap.xml') return new Response(sitemap, { headers: { 'Content-Type': 'application/xml;charset=UTF-8' } });

    const route = Object.hasOwn(assets, pathname) ? pathname : pathname + '/';
    if (!Object.hasOwn(assets, route)) return new Response('Not found', { status: 404 });
    if (route !== pathname) return Response.redirect(new URL(route, request.url), 308);
    const asset = assets[route];
    const measurementId = env.GA4_MEASUREMENT_ID;
    const isHtml = asset.contentType.startsWith('text/html');
    const host = new URL(request.url).hostname;
    const isProduction = host === 'bbdbuylist.site' || host === 'www.bbdbuylist.site';
    let body = asset.body;
    if (isHtml && isProduction && /^G-[A-Z0-9]{6,18}$/.test(measurementId ?? '')) {
      const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId +
        '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
        'gtag("js",new Date());gtag("config","' + measurementId + '");</script>';
      body = body.replace('</head>', tag + '</head>');
    }
    const headers = { 'Content-Type': asset.contentType };
    if (!isProduction) headers['X-Robots-Tag'] = 'noindex';
    return new Response(body, { headers });
  },
};
