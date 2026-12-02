export const origin = 'https://www.cnfanssp.com';
const response = await fetch(origin + '/AllProducts/', {signal: AbortSignal.timeout(25000)});
if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
const html = await response.text();
const clean = value => value.trim().replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
export const categories = [...html.matchAll(/class="filter-btn[^"]*" onclick="window.location.href='(\/[\w/-]+)'">\s*<span class="btn-text">([^<]+)/g)]
  .map(([, path, name]) => ({path, name: clean(name)})).filter(item => item.name !== 'ALL');
export const products = [...html.matchAll(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[^>]*>[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">([^<]+)</g)]
  .slice(0, 12).map(([, path, image, name, price]) => ({path, image, name: clean(name), price: clean(price)}));
if (!products.length || !categories.length) throw new Error('CNFansSP catalog markup changed');
