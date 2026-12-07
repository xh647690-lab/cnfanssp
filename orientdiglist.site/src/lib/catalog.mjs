import { execFileSync } from 'node:child_process';

export const catalogOrigin = 'https://www.cnfanssp.com';
const html = execFileSync('curl', ['-fsSL', '--max-time', '25', '--retry', '2', catalogOrigin], {
  encoding: 'utf8',
});
function sourceUrl(path) {
  const url = new URL(path, catalogOrigin);
  if (url.origin !== catalogOrigin) throw new Error('Unexpected catalog origin');
  return url.href;
}
export const products = [...html.matchAll(
  /<a href="([^"]+)" class="product-image">\s*<img\b[^>]*\bdata-src="([^"]+)"\s+alt="([^"]+)"/g,
)].slice(0, 12).map(([, url, image, name]) => ({
  name,
  image: sourceUrl(image),
  url: sourceUrl(url),
}));
export const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
  .map(([, url, name]) => ({ url: sourceUrl(url), name }));

if (!products.length || !categories.length) throw new Error('CNFansSP catalog data missing');
