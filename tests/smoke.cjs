const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1');localStorage.setItem('ta_onb','1')}catch(e){}});await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
for(const v of ['map','guide','quiz','home']){await p.click('.nav [data-go='+v+']').catch(e=>errs.push('click '+v));await p.waitForTimeout(300)}
console.log('title',await p.title(),'errors',errs);await b.close()})()
