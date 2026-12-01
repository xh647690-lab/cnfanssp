import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const pages = {};
for (const file of await readdir('dist', { recursive: true })) {
  if (file !== 'index.html' && !file.endsWith('/index.html')) continue;
  const route = '/' + file.slice(0, -'index.html'.length);
  pages[route] = await readFile('dist/' + file, 'utf8');
}
if (!pages['/']?.includes('<!-- LIVE_CATALOG -->') || !pages['/products/']?.includes('<!-- LIVE_CATALOG -->')) {
  throw new Error('Missing catalog marker');
}
await mkdir('dist/_worker.js', { recursive: true });
await writeFile('dist/_worker.js/pages.mjs', 'export default ' + JSON.stringify(pages) + ';\n');
await copyFile('worker/index.mjs', 'dist/_worker.js/index.js');
await copyFile('src/copy.mjs', 'dist/_worker.js/copy.mjs');
await copyFile('src/site.mjs', 'dist/_worker.js/site.mjs');
