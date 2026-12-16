#!/usr/bin/env node
import {readFile} from 'node:fs/promises';
const [command, ...terms] = process.argv.slice(2);
if (!['find','describe','list'].includes(command)) {
  console.log('onefeedapi list | find <words> | describe <capability>');
  process.exit(command && command !== '--help' ? 1 : 0);
}
try {
  const catalog = process.env.ONEFEED_CATALOG_FILE
    ? JSON.parse(await readFile(process.env.ONEFEED_CATALOG_FILE,'utf8'))
    : await (await fetch('https://onefeedapi.com/v1/catalog',{headers:{"X-Source":"npm-cli"},signal:AbortSignal.timeout(15000)})).json();
  const entries = catalog.data.capabilities;
  if(command === 'describe') {
    const item = entries.find(c=>c.id===terms[0]);
    if(!item) throw Error('Unknown capability');
    const {id,title,title_zh,path,method,request_schema,pricing} = item;
    console.log(JSON.stringify({id,title,title_zh,path,method,request_schema,price:pricing.price,max_charge:pricing.max_charge},null,2));
  } else {
    for(const c of entries){
      const text = [c.id,c.title,c.title_zh,c.summary_en,c.summary_zh].join(' ').toLowerCase();
      if(command==='list'||terms.every(w=>text.includes(w.toLowerCase()))) console.log([c.id,c.title,c.title_zh].join('\t'));
    }
  }
} catch(e) { console.error(e.message); process.exitCode=1; }
