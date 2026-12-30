const {chromium}=require('playwright');const OUT=process.env.SHOTS||'/tmp';
(async()=>{const b=await chromium.launch();const base=process.env.BASE||'http://localhost:8765/';
for(const [w,h,n] of [[390,844,'m'],[1280,860,'d']]){const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:n==='m'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/fonts|insights|ERR_|Failed to load/.test(m.text())&&errs.push(m.text()));
 await p.addInitScript(()=>{try{sessionStorage.setItem('ta_intro','1')}catch(e){}});
 await p.goto(base);await p.waitForTimeout(1400);
 const onb=await p.$('#fxonb');await p.screenshot({path:OUT+'/f-onb-'+n+'.png'});
 if(onb){await p.click('#fxon');await p.waitForTimeout(250);await p.click('#fxon');await p.waitForTimeout(250);await p.click('#fxon');await p.waitForTimeout(400)}
 // search
 await p.click('#fxsb');await p.waitForTimeout(200);await p.fill('#fxsq','amir temur');await p.waitForTimeout(400);
 const nres=await p.$$eval('#fxsr [data-sr]',e=>e.length);await p.screenshot({path:OUT+'/f-search-'+n+'.png'});
 await p.click('#fxsr [data-sr^="t|"]');await p.waitForTimeout(600);
 const hash1=await p.evaluate(()=>location.hash);const rep=!!await p.$('#gmain [data-fxrep]');
 await p.click('#gmain [data-fxrep]');await p.waitForTimeout(300);await p.screenshot({path:OUT+'/f-report-'+n+'.png'});await p.click('#fxrep .fxm-x');await p.waitForTimeout(300);
 // quiz feedback
 await p.click('.nav [data-go=quiz]');await p.waitForTimeout(400);
 const st=await p.$('#qa .btn');if(st){await st.click();await p.waitForTimeout(400)}
 const opt=await p.$('#qa .opts [data-o]');if(opt){await opt.click();await p.waitForTimeout(150)}
 const fb=await p.$eval('#qa .opts',e=>!!e.querySelector('.fx-ok,.fx-bad')).catch(()=>false);
 // map search
 await p.click('.nav [data-go=map]');await p.waitForTimeout(400);await p.fill('#fxmq','Samarqand');await p.waitForTimeout(300);const mr=await p.$$eval('#fxmr button',e=>e.length);
 await p.fill('#fxmq','Rim');await p.waitForTimeout(250);await p.screenshot({path:OUT+'/f-mapsearch-'+n+'.png'});const b1=await p.$('#fxmr button');if(b1){await b1.click();await p.waitForTimeout(800)}
 // home continue card
 await p.click('.nav [data-go=home]');await p.waitForTimeout(600);const cont=await p.$eval('#fxcont',e=>!e.hidden);await p.screenshot({path:OUT+'/f-home-'+n+'.png'});
 // deep link
 await p.goto(base+hash1.replace(/^/,''));await p.waitForTimeout(900);const deep=await p.evaluate(()=>[document.querySelector('.view.on').id,!!document.querySelector('#gmain .gt')]);
 // back button
 await p.goBack().catch(()=>{});await p.waitForTimeout(400);
 const sw=await p.evaluate(()=>navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>!!r));
 console.log(n,JSON.stringify({onb:!!onb,nres,hash1,rep,fb,mr,cont,deep,sw,errs}));await ctx.close()}
await b.close()})()
