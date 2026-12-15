const sourcePages = [
  'https://www.cnfanssp.com/AllProducts/',
  'https://www.cnfanssp.com/'
];

async function readCatalog(url) {
  const response = await fetch(url, {
    headers: {Accept: 'text/html'},
    redirect: 'error',
    signal: AbortSignal.timeout(6500)
  });
  if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) {
    throw new Error('Unexpected catalog response');
  }
  const markup = await response.text();
  if (!/\/AllProducts\/\d+\.html/i.test(markup)) {
    throw new Error('No listings in upstream response');
  }
  return markup;
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path !== '/catalog-source') return env.ASSETS.fetch(request);
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, {status: 405, headers: {Allow: 'GET, HEAD'}});
    }

    const headers = {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex'
    };
    try {
      const catalog = await Promise.any(sourcePages.map(readCatalog));
      headers['Cache-Control'] = 'public, max-age=120';
      return new Response(request.method === 'HEAD' ? null : catalog, {headers});
    } catch {
      return new Response(request.method === 'HEAD' ? null : 'Catalog unavailable', {status: 502, headers});
    }
  }
};
