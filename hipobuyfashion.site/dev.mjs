import http from 'node:http';
import worker from './dist/server/index.js';
const arg=process.argv.find((_,i,a)=>a[i-1]==='--port');
const port=Number(arg||process.env.PORT||4173);
http.createServer(async(req,res)=>{try{const r=await worker.fetch(new Request('http://localhost:'+port+req.url,{headers:req.headers}));res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch(e){res.writeHead(500);res.end(String(e))}}).listen(port,'0.0.0.0');
