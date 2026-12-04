import { mkdir, copyFile } from 'node:fs/promises';

const dist = new URL('./dist/server/', import.meta.url);
const modules = ['editorial.mjs', 'brand.mjs', 'content.mjs', 'locale.mjs', 'locale-base.mjs', 'translations.mjs'];
await mkdir(dist, {recursive: true});
await Promise.all([
  copyFile(new URL('./site.mjs', import.meta.url), new URL('index.js', dist)),
  ...modules.map(name => copyFile(new URL(name, import.meta.url), new URL(name, dist))),
]);
