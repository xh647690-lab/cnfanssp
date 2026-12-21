import http from 'node:http';
import worker from '../dist/server/index.js';
const port=Number(process.env.PORT||3000);
http.createServer(async(req,res)=>{try{const out=await worker.fetch(new Request('http://localhost:'+port+(req.url||'/')));res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()))}catch(e){res.writeHead(500);res.end('Preview error')}}).listen(port,'0.0.0.0');
