import worker from '../worker/index.js';
import assert from 'node:assert/strict';
const sitemap=await (await worker.fetch(new Request('https://fansbuyqc.site/sitemap.xml'))).text();
assert.equal(sitemap.match(/<loc>/g).length,16);
const page=await (await worker.fetch(new Request('https://fansbuyqc.site/faq'))).text();
assert(page.includes('https://fansbuyqc.site/faq'));assert(!page.includes('noindex'));assert(page.includes('google-site-verification')===false);
console.log('16 sitemap URLs, self canonical, index allowed');
