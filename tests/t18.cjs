const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:430,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/font|net::/i.test(m.text())&&errs.push(m.text()));
await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1');localStorage.setItem('ta_onb','1')}catch(e){}});
await p.goto('file://'+require('path').resolve(__dirname,'../src/test.html'));await p.waitForTimeout(400);
await p.click('.nav [data-go=quiz]').catch(async()=>{await p.evaluate(()=>document.querySelector('[data-go=quiz]').click())});
await p.waitForTimeout(300);
console.log('cards',await p.$$eval('#mkx .mk-card',e=>e.length));
for(const id of['dm1','dm2']){
 await p.click('#mkx [data-id='+id+']');
 // answer via data: pull key from page
 const info=await p.evaluate(async(id)=>{return 0},id);
 for(let i=0;i<45;i++){
  const t=await p.$$eval('#mkx .mk-op',e=>e.length);
  if(t){await p.click('#mkx .mk-op:nth-child(1)')}else{const ins=await p.$$('#mkx input[data-mk=in]');for(const x of ins)await x.fill('Mussolini')}
  if(i<44)await p.click('#mkx [data-mk=next]');
 }
 if(id==='dm1'){await p.waitForTimeout(100);await p.screenshot({path:'mk-run.png'})}
 await p.click('#mkx [data-mk=fin]');await p.click('#mkx [data-mk=fin]').catch(()=>{});
 await p.waitForTimeout(200);
 console.log(id,await p.$eval('#mkx .mk-st b',e=>e.textContent),await p.$$eval('#mkx .mk-rv .mk-q',e=>e.length));
 if(id==='dm1')await p.screenshot({path:'mk-res.png',fullPage:false});
 await p.click('#mkx [data-mk=flt][data-k=bad]');console.log(' bad',await p.$$eval('#mkx .mk-rv .mk-q',e=>e.length));
 await p.click('#mkx [data-mk=quit]');
}
console.log(errs);await b.close()})()
