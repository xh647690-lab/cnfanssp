import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFile } from 'node:fs/promises';

const origin = 'https://www.cnfanssp.com';
const { stdout: html } = await promisify(execFile)('curl', [
  '--fail', '--silent', '--show-error', '--location', '--max-time', '30',
  origin + '/AllProducts/',
]);
const structured = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(([, json]) => JSON.parse(json));
const list = structured.find(entry => entry['@type'] === 'ItemList');
function sourceUrl(path, pattern) {
  const url = new URL(path, origin);
  if (url.origin !== origin || !pattern.test(url.pathname)) throw new Error('Unexpected catalog URL');
  return url.href;
}
const products = list.itemListElement.map(({ item, url }) => ({
  name: item.name.trim(),
  url: sourceUrl(url, /^\/AllProducts\/\d+\.html$/),
  image: sourceUrl(item.image, /^\/uploads\//),
}));
const featured = products.find(product => product.url.endsWith('/6667.html'));
if (!featured || products.length < 5) throw new Error('Incomplete CNFansSP catalog');
const categories = [...html.matchAll(/onclick="window\.location\.href='(\/[a-z-]+\/)'"\s*>\s*<span class="btn-text">([^<]+)</g)]
  .map(([, path, label]) => ({ path, label, url: new URL(path, origin).href }));
if (categories.length < 10) throw new Error('Incomplete CNFansSP categories');
await writeFile(new URL('../src/catalog.generated.json', import.meta.url), JSON.stringify({
  featured, products: products.filter(product => product !== featured).slice(0, 8), categories,
}));
