const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1');localStorage.setItem('ta_onb','1')}catch(e){}});
await p.goto('file://'+require('path').resolve(__dirname,'../src/test.html'));await p.waitForTimeout(400);
await p.click('.nav [data-go=guide]');await p.click('[data-gs=u]');
for(const [g,t,n] of [[8,'b5','b5'],[7,'a4','a4'],[10,'d13','d13']]){await p.click('[data-gg="'+g+'"]');await p.waitForTimeout(200);await p.click('#gdx .gcd[data-gt="'+t+'"]');await p.waitForTimeout(400);
 const y=await p.evaluate(()=>{const e=document.querySelector('.gtb');return e?e.getBoundingClientRect().top+scrollY-120:0});await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(200);await p.screenshot({path:'tb-'+n+'.png'})}
console.log(errs);await b.close()})()
