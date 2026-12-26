import http from 'node:http';
import worker from './dist/server/index.js';
http.createServer(async (req,res)=>{const r=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method}));res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}).listen(Number(process.argv[process.argv.indexOf('--port')+1])||Number(process.env.PORT)||4173,'0.0.0.0');
