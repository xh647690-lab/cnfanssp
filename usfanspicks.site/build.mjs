import fs from 'node:fs';
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js', ['locales.mjs','editorial-locales.mjs','editorial-routes.mjs','worker.mjs'].map(f=>fs.readFileSync(f,'utf8').replace(/^export const /gm,'const ')).join('\n'));
