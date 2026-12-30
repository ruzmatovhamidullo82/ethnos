const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[390,844,'m'],[1280,800,'d']]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1');localStorage.setItem('ta_onb','1')}catch(e){}});
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(600);
await p.click('.nav [data-go=map]');await p.waitForTimeout(400);
await p.click('#zfs');await p.waitForTimeout(500);
const box=await p.$eval('#map',e=>{const r=e.getBoundingClientRect();return [r.width,r.height,e.getAttribute('viewBox')]});
await p.mouse.click(w*0.6,h*0.4);await p.waitForTimeout(400);
const shown=await p.$eval('#mi',e=>e.classList.contains('show'));
await p.screenshot({path:'/tmp/claude-0/s/970142445912/scratchpad/fs-'+n+'.png'});
await p.click('#zin');await p.waitForTimeout(300);
await p.keyboard.press('Escape');await p.waitForTimeout(400);
const after=await p.evaluate(()=>[document.body.classList.contains('mapfs'),document.querySelector('#map').getAttribute('viewBox'),!!document.querySelector('.maplay #mi:not(.fsinfo)')]);
console.log(n,'fsbox',box,'info shown',shown,'after exit',after,errs)}
await b.close()})()
