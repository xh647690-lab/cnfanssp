import {mkdir,writeFile} from 'node:fs/promises';
import worker from '../worker.mjs';
await mkdir('public/brand',{recursive:true});
for (const name of ['dino.png','logo.svg','favicon.svg','favicon.png']) {
  const response=await worker.fetch(new Request('https://superbuydeals.store/brand/'+name),{});
  if (!response.ok) throw Error('Missing official asset '+name);
  await writeFile('public/brand/'+name,Buffer.from(await response.arrayBuffer()));
}
