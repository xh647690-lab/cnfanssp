import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { guides } from './src/content.mjs';
const paths = ['', 'catalog/', 'categories/', 'faq/', 'guides/', ...guides.map(guide => 'guides/' + guide.slug + '/')];
const pages = Object.fromEntries(await Promise.all(paths.map(async path => ['/' + path, await readFile('dist/' + path + 'index.html','utf8')])));
const worker = await readFile('worker.mjs','utf8');
await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/index.js', worker + '\nexport default createWorker(' + JSON.stringify(pages) + ');\n');
