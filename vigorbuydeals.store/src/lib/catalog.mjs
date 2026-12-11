import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

export const origin = 'https://www.cnfanssp.com';
const run = promisify(execFile);

async function read(path) {
  const { stdout } = await run('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '25', origin + path], { maxBuffer: 4_000_000 });
  return stdout;
}

function upstreamUrl(path) {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Unexpected CNFansSP resource URL');
  return url.href;
}

function products(html, limit) {
  const pattern = /<a\s+href="([^"]+)"\s+class="product-image">[\s\S]*?data-src="([^"]+)"\s+alt="([^"]+)"[\s\S]*?class="product-price">\s*([\d.]+)/g;
  return Array.from(html.matchAll(pattern)).slice(0, limit).map(([, href, image, title, price]) => ({
    href: upstreamUrl(href), image: upstreamUrl(image), title, price,
  }));
}

export const links = {
  catalog: origin + '/AllProducts/',
  search: origin + '/search.html',
  sample: origin + '/AllProducts/6667.html',
  signup: 'https://vigorbuy.com/signUp',
  buy: 'https://vigorbuy.com/product/2/7632511460',
};

let catalog;
export function loadCatalog() {
  catalog ??= fetchCatalog();
  return catalog;
}

async function fetchCatalog() {
  const home = await read('/');
  const paths = [...home.matchAll(/<a\s+href="(https:\/\/www\.cnfanssp\.com\/[^"]+)"\s+class="category-item/g)]
    .map(([, url]) => new URL(url).pathname);
  if (paths.length !== 10) throw new Error('CNFansSP category list could not be read');
  const latest = products(home, 8);
  if (latest.length !== 8) throw new Error('CNFansSP product feed could not be read');
  const showcases = await Promise.allSettled([0, 1, 6].map(async index => {
    const [item] = products(await read(paths[index]), 1);
    return item;
  }));
  const collage = showcases.map((entry, index) => entry.status === 'fulfilled' && entry.value ? entry.value : latest[index + 1]);
  return { categories: paths.map(upstreamUrl), latest, collage };
}
