import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { guides, questions } from './src/editorial.mjs';

const read = (name) => readFile(new URL(name, import.meta.url), 'utf8');
const [page, home, language, logo, worker, localeJson] = await Promise.all([
  read('./src/index.html'), read('./src/home.html'), read('./src/language.js'),
  read('./src/logo.b64'), read('./src/worker.mjs'), read('./src/editorial-locales.json')
]);
const editorialLocales = JSON.parse(localeJson);
const inputs = {page, home, language, logo: logo.trim(), guides, questions, editorialLocales};
const declarations = Object.entries(inputs).map(([name, value]) => `const ${name} = ${JSON.stringify(value)};`);
await mkdir(new URL('./dist/server/', import.meta.url), {recursive:true});
await writeFile(new URL('./dist/server/index.js', import.meta.url), [...declarations, worker].join('\n'));
