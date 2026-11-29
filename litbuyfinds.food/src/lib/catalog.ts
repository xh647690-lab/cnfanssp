import { load } from 'cheerio';
export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
export async function read(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`cnfanssp returned ${response.status}`);
  return load(await response.text());
}
let catalogRequest: ReturnType<typeof read>;
export function readCatalog() {
  return catalogRequest ??= read(catalog);
}
export function categoriesFrom($: Awaited<ReturnType<typeof read>>) {
  return $('.filter-options button').toArray().flatMap(button => {
    const path = $(button).attr('onclick')?.match(/href='(\/[\w/-]+)'/)?.[1];
    return path ? [{ name: $(button).text().trim(), href: origin + path }] : [];
  });
}
