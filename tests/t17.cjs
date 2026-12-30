const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/font|net::/i.test(m.text())&&errs.push(m.text()));
await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1');localStorage.setItem('ta_onb','1')}catch(e){}});
await p.goto('file://'+require('path').resolve(__dirname,'../src/test.html'));await p.waitForTimeout(400);
await p.click('.nav [data-go=guide]');
await p.click('[data-gs=u]');
for(const g of [7,8,9,10]){await p.click('[data-gg="'+g+'"]');await p.waitForTimeout(300);
 const ids=await p.$$eval('#gdx .gcd[data-gt]',e=>e.map(x=>x.dataset.gt));console.log(g,ids.length,await p.$eval('#gdx .gcov',e=>e.textContent.slice(0,70)).catch(()=>''));
 let bad=0,pts=0;
 for(const id of ids){await p.click('#gdx [data-gt="'+id+'"]');await p.waitForTimeout(40);const r=await p.evaluate(()=>({n:document.querySelector('#gmain').innerText.length,nan:/NaN/.test(document.querySelector('#gmain').innerHTML),pts:document.querySelectorAll('#gmain svg circle').length}));if(r.n<80||r.nan){bad++;console.log('BAD',id,r)}pts+=r.pts;await p.click('#gdx [data-gp=home]')}
 console.log(' bad',bad,'circles',pts)}
await p.click('[data-gg="10"]');await p.click('#gdx [data-gt]:nth-of-type(3)').catch(()=>{});await p.waitForTimeout(500);await p.screenshot({path:'u-topic.png'});
await p.click('[data-gs=j]');console.log('jahon',await p.$$eval('#gdx .gcd[data-gt]',e=>e.length));
console.log(errs);await b.close()})()
