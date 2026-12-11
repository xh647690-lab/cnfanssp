const source = 'https://cnfanssp.com';

async function page(path) {
  const response = await fetch(new URL(path, source), { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`CNFansSP ${path}: ${response.status}`);
  return response.text();
}

function sourceUrl(path) {
  const url = new URL(path, source);
  if (url.hostname === 'www.cnfanssp.com') url.hostname = 'cnfanssp.com';
  if (url.origin !== source) throw new Error('Unexpected CNFansSP link');
  return url.href;
}

export async function loadCatalog() {
  const [home, detail] = await Promise.all([page('/'), page('/AllProducts/6667.html')]);
  const structuredData = Array.from(home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1]));
  const catalog = structuredData.find(entry => entry['@type'] === 'ItemList');
  const products = catalog.itemListElement.slice(0, 8).map(({ item }) => ({
    name: item.name,
    image: sourceUrl(item.image),
    url: sourceUrl(item.url),
  }));
  const featured = products.find(item => item.url === sourceUrl('/AllProducts/6667.html'));
  const seller = detail.match(/href="(https:\/\/weidian\.com\/item\.html\?itemID=7632511460)"/);
  if (!featured || !seller) throw new Error('Sample product mapping could not be verified');
  const id = new URL(seller[1]).searchParams.get('itemID');
  const categories = Array.from(home.matchAll(/<a href="([^"]+)" class="category-item glass-card">[\s\S]*?<h3>([^<]+)<\/h3>/g), ([, url, name]) => ({ url: sourceUrl(url), name }));
  return { source, products, featured, id, categories: categories.slice(0, 7) };
}
