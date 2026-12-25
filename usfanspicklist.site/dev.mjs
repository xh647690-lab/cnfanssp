import {createServer} from 'node:http';
import app from './dist/server/index.js';
const port=Number(process.env.PORT||3000);
createServer(async (req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost:'+port);
    const result=await app.fetch(new Request(url,{method:req.method,headers:req.headers}));
    res.writeHead(result.status,Object.fromEntries(result.headers));
    res.end(Buffer.from(await result.arrayBuffer()));
  }catch(e){res.writeHead(500,{'content-type':'text/plain'});res.end('Preview temporarily unavailable');console.error(e);}
}).listen(port,'0.0.0.0',()=>console.log('Preview ready on '+port));
