import fs from 'node:fs';
fs.mkdirSync('dist/pages',{recursive:true});
fs.copyFileSync('dist/server/index.js','dist/pages/_worker.js');
fs.writeFileSync('dist/pages/_routes.json',JSON.stringify({version:1,include:['/*'],exclude:[]}));
fs.writeFileSync('dist/pages/index.html','<!doctype html><html lang="en"><head><meta name="robots" content="noindex"><title>LitBuy QC Picks</title></head><body>Loading LitBuy QC Picks</body></html>');
