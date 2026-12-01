import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const register = 'https://login.superbuy.com/en/page/login/?type=register';
export const all = origin + '/AllProducts/';
const samplePath = '/AllProducts/6667.html';

function sourceUrl(value) {
  if (!value) return undefined;
  const url = new URL(value, origin);
  return ['www.cnfanssp.com', 'cnfanssp.com'].includes(url.hostname) && url.protocol === 'https:' ? url.href : undefined;
}

async function read(path) {
  const response = await fetch(new URL(path, origin), {signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${path}`);
  return load(await response.text());
}

function products($) {
  return $('.product-image').toArray().flatMap(link => {
    const href = sourceUrl($(link).attr('href'));
    const img = $(link).find('img').first();
    const image = sourceUrl(img.attr('data-src') || img.attr('src'));
    const name = img.attr('alt')?.trim();
    return href && image && name ? [{href, image, name}] : [];
  });
}

export const catalog = (async () => {
  const [home, sample, shoes, jackets, accessories] = await Promise.all(
    ['/', samplePath, '/shoes/', '/jackets/', '/accessories/'].map(read)
  );
  const categories = home('.category-item').toArray().flatMap(node => {
    const href = sourceUrl(home(node).attr('href'));
    const name = home(node).find('h3').text().trim();
    return href && name ? [{href, name}] : [];
  });
  const hero = {
    href: origin + samplePath,
    image: sourceUrl(sample('meta[property="og:image"]').attr('content')),
    name: sample('h1').first().text().trim(),
    buy: sample('a.platform-option[href^="https://www.superbuy.com/en/page/buy/"]').first().attr('href'),
    logo: sourceUrl(sample('img[alt="Superbuy Link"]').attr('data-src')),
  };
  const cards = [shoes, jackets, accessories, home].flatMap(page => products(page).slice(0, 3));
  if (!hero.image || !hero.name || !hero.buy || categories.length < 5 || cards.length < 8) {
    throw new Error('CNFansSP catalog structure changed');
  }
  return {hero, cards, categories};
})();
