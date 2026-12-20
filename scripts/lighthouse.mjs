import {spawn} from 'node:child_process';
import {setTimeout as sleep} from 'node:timers/promises';
import {writeFile} from 'node:fs/promises';
import {chromium} from '@playwright/test';
import * as launcher from 'chrome-launcher';
import lighthouse from 'lighthouse';
const origin='http://127.0.0.1:3312';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3312'],{stdio:'inherit'});
let chrome;
try{
 let listening=false;
 for(let i=0;i<40&&!listening;i++){try{listening=(await fetch(origin)).ok;}catch{await sleep(250);}}
 if(!listening)throw Error('Production server did not start. Run npm run build first.');
 chrome=await launcher.launch({chromePath:chromium.executablePath(),chromeFlags:['--headless=new','--no-sandbox','--disable-dev-shm-usage']});
 const result=await lighthouse(origin,{port:chrome.port,logLevel:'error',output:'json',onlyCategories:['performance','accessibility','best-practices','seo']});
 if(!result?.lhr)throw Error('Lighthouse did not return a report');
 console.log(JSON.stringify({version:result.lhr.lighthouseVersion,scores:Object.fromEntries(Object.entries(result.lhr.categories).map(([k,v])=>[k,Math.round(100*v.score)])),failed:Object.values(result.lhr.audits).filter(a=>a.score!==null&&a.score<1&&a.scoreDisplayMode==='binary').map(a=>a.id)},null,2));
 if(process.env.INSFP_LIGHTHOUSE_JSON)await writeFile(process.env.INSFP_LIGHTHOUSE_JSON,JSON.stringify(result.lhr,null,2));
}finally{if(chrome)await chrome.kill();server.kill('SIGTERM');}
