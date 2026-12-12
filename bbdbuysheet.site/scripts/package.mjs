import { mkdir, readFile, writeFile, copyFile, readdir } from 'node:fs/promises';

const types = {
  html: 'text/html', css: 'text/css', js: 'text/javascript',
  png: 'image/png', ico: 'image/x-icon',
  xml: 'application/xml', txt: 'text/plain',
};
const files = await readdir('dist', { recursive:true, withFileTypes:true });
const entries = files.filter(file => file.isFile() && !file.parentPath.startsWith('dist/server'));
const assets = Object.fromEntries(await Promise.all(entries.map(async file => {
  const filePath = file.parentPath + '/' + file.name;
  const pathname = filePath.slice(4).replace(/index\.html$/, '');
  const ext = file.name.split('.').at(-1);
  const binary = ext === 'ico' || ext === 'png';
  return [pathname, { body: await readFile(filePath, binary ? 'base64' : 'utf8'), type:types[ext], binary }];
})));
const site = 'https://bbdbuysheet.site';
const locations = Object.keys(assets).filter(path => assets[path].type === 'text/html').sort();
assets['/sitemap.xml'] = {
  type:'application/xml',
  body:'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    locations.map(path => '\n  <url><loc>' + site + path + '</loc></url>').join('') +
    '\n</urlset>\n',
};
assets['/robots.txt'] = {
  type:'text/plain',
  body:'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + site + '/sitemap.xml\n',
};
await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/assets.js', 'export default ' + JSON.stringify(assets));
await copyFile('src/worker.js', 'dist/server/index.js');
