const archiveUrl = 'https://raw.githubusercontent.com/xh647690-lab/cnfanssp/01163de1463f9e4c11ea82dda05e254b8b232307/cnshopperfinds.store/cnshopperfinds-store-pages.zip';
const archiveHash = '00ed31ccbcb42954192c1ca375381da7c3b2750053e2679d1746aff88d260d48';
const contentTypes = {
  html: 'text/html; charset=utf-8',
  xml: 'application/xml; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  png: 'image/png',
};
let cached;

async function loadFiles() {
  const response = await fetch(archiveUrl, {cf:{cacheEverything:true,cacheTtl:86400}});
  if (!response.ok) throw new Error('Deployment package unavailable');
  const data = await response.arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  const hash = Array.from(digest, b=>b.toString(16).padStart(2,'0')).join('');
  if (hash !== archiveHash) throw new Error('Deployment package integrity check failed');
  const zip = new DataView(data);
  const files = new Map();
  const names = new TextDecoder();
  let offset = 0;
  while (offset + 30 <= data.byteLength && zip.getUint32(offset,true) === 0x04034b50) {
    const method = zip.getUint16(offset+8,true);
    const size = zip.getUint32(offset+18,true);
    const nameSize = zip.getUint16(offset+26,true);
    const extraSize = zip.getUint16(offset+28,true);
    const start = offset+30+nameSize+extraSize;
    const name = names.decode(new Uint8Array(data, offset+30, nameSize));
    const bytes = data.slice(start,start+size);
    files.set('/'+name, {method,bytes});
    offset = start+size;
  }
  if (!files.has('/index.html') || !files.has('/sitemap.xml')) throw new Error('Incomplete deployment package');
  return files;
}

export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
    }
    const url = new URL(request.url);
    const path = url.pathname;
    try {
      cached ??= await loadFiles();
      const files = cached;
      if (!path.endsWith('/') && files.has(path+'/index.html')) {
        url.pathname += '/';
        return Response.redirect(url,301);
      }
      const key = path.endsWith('/') ? path+'index.html' : path;
      const entry = files.get(key);
      if (!entry) return new Response('Not found',{status:404});
      const type = contentTypes[key.split('.').at(-1)] || 'application/octet-stream';
      const body = request.method === 'HEAD' ? null : entry.method === 8
        ? new Blob([entry.bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
        : entry.bytes;
      return new Response(body,{headers:{
        'Content-Type': type,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': path.startsWith('/_astro/') ? 'public, max-age=31536000, immutable' : 'public, max-age=300',
      }});
    } catch(error) {
      console.error(error.message);
      return new Response('Site temporarily unavailable',{status:503,headers:{'Retry-After':'60'}});
    }
  },
};
