import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {join, relative} from 'node:path';

async function collect(directory) {
  const entries = await readdir(directory, {withFileTypes:true});
  return (await Promise.all(entries.map(async entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? collect(path) : [path];
  }))).flat();
}

const files = Object.fromEntries(await Promise.all(
  (await collect('dist')).filter(path => !path.startsWith('dist/server/')).map(async path => [
    '/' + relative('dist', path).replace(/index\.html$/, ''), await readFile(path,'utf8'),
  ]),
));
await mkdir('dist/server', {recursive:true});
await writeFile('dist/server/index.js', 'const files = ' + JSON.stringify(files) + ';\n' + await readFile('worker.mjs','utf8'));
