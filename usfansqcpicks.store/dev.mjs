import {createServer} from 'node:http';
import app from './dist/server/index.js';
const port=Number(process.env.PORT||process.argv.find((_,i)=>process.argv[i-1]==='--port')||3000);
createServer(async (req,res)=>{try{const request=new Request('http://'+(req.headers.host||'localhost')+req.url,{headers:req.headers});const response=await app.fetch(request);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch(e){res.writeHead(500);res.end('Preview unavailable')}}).listen(port,'0.0.0.0');
