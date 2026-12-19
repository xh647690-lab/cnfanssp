import fs from 'node:fs';
fs.copyFileSync('generated-worker.mjs','dist/_worker.js');
fs.copyFileSync('brand/logo.svg','dist/logo.svg');
fs.writeFileSync('dist/favicon.ico',Buffer.from(fs.readFileSync('brand/favicon.base64','utf8').trim(),'base64'));
fs.writeFileSync('dist/.assetsignore','_worker.js\n');
