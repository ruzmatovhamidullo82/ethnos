const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1');localStorage.setItem('ta_onb','1')}catch(e){}});
await p.goto('file://'+require('path').resolve(__dirname,'../src/test.html'));await p.waitForTimeout(400);
await p.click('.nav [data-go=guide]');
for(const g of [7,8,9,10,11]){await p.click('[data-gg="'+g+'"]');await p.waitForTimeout(300);console.log(g,await p.$$eval('#gdx .gcd[data-gt]',e=>e.length),await p.$eval('#gdx .gcov, #gdx h1',e=>e.textContent.slice(0,60)).catch(()=>''))}
await p.click('#gdx [data-gp=chrono]').catch(()=>{});await p.waitForTimeout(600);await p.screenshot({path:'k-chrono.png'});
console.log(errs);await b.close()})()
