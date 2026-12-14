const sourceUrls = [
  'https://www.cnfanssp.com/AllProducts/',
  'https://cnfanssp.com/AllProducts/'
];

export async function getCatalogSource() {
  for (const url of sourceUrls) {
    try {
      const upstream = await fetch(url, {
        headers: { Accept: 'text/html' },
        signal: AbortSignal.timeout(4500)
      });
      if (upstream.ok && upstream.headers.get('content-type')?.includes('text/html')) {
        const finalUrl = new URL(upstream.url || url);
        if (!sourceUrls.some(source => new URL(source).origin === finalUrl.origin)) continue;
        return new Response(upstream.body, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=180',
            'X-Content-Type-Options': 'nosniff',
            'X-Robots-Tag': 'noindex'
          }
        });
      }
    } catch {}
  }
  return new Response('Catalog unavailable', { status: 502 });
}
