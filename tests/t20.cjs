const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,n] of [[390,'m'],[1100,'d']]){const p=await b.newPage({viewport:{width:w,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1');localStorage.setItem('ta_onb','1')}catch(e){}});
await p.goto('file://'+require('path').resolve(__dirname,'../src/test.html'));await p.waitForTimeout(400);
await p.click('.nav [data-go=map]');for(const v of ['map','era','tl','guide','enc','quiz','study','play']){if(v==='guide')await p.click('.nav [data-go=guide]');if(v==='quiz')await p.click('.nav [data-go=quiz]');if(!['guide','quiz'].includes(v))await p.click('.view.on .gtabs [data-go='+v+']');await p.waitForTimeout(200);
 console.log(n,v,await p.evaluate(()=>document.querySelector('.view.on').id),await p.$eval('.nav [aria-current]',e=>e.dataset.go),await p.$$eval('.view.on .gtabs [aria-selected=true]',e=>e.length))}
await p.screenshot({path:'tab-'+n+'.png'});console.log(errs)}
await b.close()})()
