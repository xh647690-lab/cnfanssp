import {mkdir,copyFile,writeFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});await copyFile('worker.js','dist/_worker.js');await writeFile('dist/_routes.json',JSON.stringify({version:1,include:['/*'],exclude:[]}));await writeFile('dist/index.html','<!doctype html><html><head><title>CSSBuy List</title></head><body></body></html>');
