/* ================= Ethnos features: routing, continue, streak, search, onboarding, report, map search ================= */
const FX={};
const nrm=s=>String(s||'').toLowerCase().replace(/[‘’ʻʼ`´]/g,"'").replace(/\s+/g,' ').trim();
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const jget=(k,d)=>{try{return JSON.parse(LS.g(k)||'')??d}catch(e){return d}};
const jset=(k,v)=>LS.s(k,JSON.stringify(v));
const GOAL=20;

/* ---------- activity, streak ---------- */
function act(n){const d=jget('ta_days',{}),k=today();d[k]=(d[k]||0)+(n||1);const keys=Object.keys(d).sort();while(keys.length>120)delete d[keys.shift()];jset('ta_days',d);streakBadge()}
function streak(){const d=jget('ta_days',{});let s=0;const c=new Date();if(!d[today()])c.setDate(c.getDate()-1);
 for(;;){const k=c.getFullYear()+'-'+String(c.getMonth()+1).padStart(2,'0')+'-'+String(c.getDate()).padStart(2,'0');if(d[k]){s++;c.setDate(c.getDate()-1)}else break}return s}
const FLAME='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.2 1.8 1 2.8 2 3.3C10.5 8 11 5 12 2z" fill="currentColor"/></svg>';
function streakBadge(){const b=document.getElementById('fxst');if(!b)return;const s=streak(),n=jget('ta_days',{})[today()]||0;b.innerHTML=FLAME+'<b>'+s+'</b>';b.title=s+' kunlik seriya · bugun '+n+'/'+GOAL;b.classList.toggle('hot',n>=GOAL)}

/* ---------- last place (continue card) ---------- */
function setLast(o){const l=jget('ta_last',{});Object.assign(l,o,{ts:Date.now()});jset('ta_last',l)}
const allTopics=()=>{const out=[];[['j',D.gd],['u',D.gu]].forEach(([s,G])=>Object.keys(G).forEach(g=>{const gd=G[g];if(!gd||!gd.ch)return;gd.ch.forEach((c,ci)=>c.topics.forEach(x=>out.push({s,g:+g,id:x.id,t:x.t,sub:gd.t.split(' · ')[0],x})))}));return out};
let ATOP=null;const ATP=()=>ATOP||(ATOP=allTopics());
function openTopic(s,g,id){if(GS.s!==s)gSetS(s);if(GS.g!==+g)gSetG(+g);if(view!=='guide')go('guide');guideGo('topic',id)}
function contCard(){
 const el=document.getElementById('fxcont');if(!el)return;const l=jget('ta_last',{}),rd=gReadG(),all=ATP(),done=all.filter(t=>rd[t.id]).length,pc=all.length?Math.round(done/all.length*100):0;
 const s=streak(),n=jget('ta_days',{})[today()]||0,g=Math.min(100,Math.round(n/GOAL*100));
 const tp=l.topic&&all.find(t=>t.id===l.topic.id&&t.s===l.topic.s);
 const mk=l.mock&&D.mk&&D.mk.find(m=>m.id===l.mock);
 if(!tp&&!mk&&!s&&!done){el.hidden=true;return}
 el.hidden=false;
 el.innerHTML=`<div class="fxc-main"><span class="eyebrow">Davom eting</span>${tp?`<h3>${esc(tp.t)}</h3><p class="note">${esc(tp.g+'-sinf · '+tp.sub)}</p><div class="row"><button class="btn" data-fxtopic="${tp.s}|${tp.g}|${tp.id}">Davom etish →</button>${mk?`<button class="btn ghost" data-go="quiz">${esc(mk.t||'Mock')}</button>`:''}</div>`:mk?`<h3>${esc(mk.t||'Mock')}</h3><div class="row"><button class="btn" data-go="quiz">Mockni ochish →</button></div>`:`<h3>Bugungi mashg‘ulot</h3><div class="row"><button class="btn" data-go="guide">Qo‘llanmalarni ochish →</button></div>`}</div>
 <div class="fxc-stats"><div class="fxring" style="--p:${g}"><span><b>${n}</b>/${GOAL}</span></div><div><p><b class="fxflame">${FLAME} ${s} kun</b> seriya</p><p class="note">Bugungi maqsad: ${GOAL} ta harakat</p><div class="fxbar"><i style="width:${pc}%"></i></div><p class="note">${done} / ${all.length} mavzu o‘qilgan (${pc}%)</p></div></div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fxtopic]');if(b){const [s,g,id]=b.dataset.fxtopic.split('|');openTopic(s,+g,id)}});

/* ---------- routing (#/section, #/guide/u/8/b5) ---------- */
let routing=false;
function hashFor(){if(view==='guide'&&GS.page==='topic'&&GS.id)return`#/guide/${GS.s}/${GS.g}/${GS.id}`;if(view==='guide')return`#/guide/${GS.s}/${GS.g}`;return view==='home'?'#/':'#/'+view}
function pushHash(){if(routing)return;const h=hashFor();if(location.hash!==h){try{history.pushState(null,'',h)}catch(e){}}}
function route(){const p=(location.hash||'').replace(/^#\/?/,'').split('/').filter(Boolean);routing=true;
 try{const v=p[0]||'home';
  if(v==='guide'){const s=p[1]==='u'?'u':'j';if(GS.s!==s)gSetS(s);if(p[2]&&GSUBS[s][p[2]])gSetG(+p[2]);go('guide');if(p[3]&&gTopics.find(x=>x.id===p[3]))guideGo('topic',p[3]);else guideGo('home')}
  else if(['home','map','tl','era','enc','study','quiz','play'].includes(v))go(v);}finally{routing=false}}
{const _go=go;go=function(v){_go(v);pushHash();if(v==='home')contCard()};
 const _gg=guideGo;guideGo=function(p,id){_gg(p,id);if(p==='topic'&&id){const x=gTopics.find(t=>t.id===id);if(x){setLast({topic:{s:GS.s,g:GS.g,id}});act(1)}}pushHash();fxTopicExtras()}}
addEventListener('popstate',route);

/* ---------- report a mistake ---------- */
const REPORT_TG='';/* Telegram username (masalan 'ethnos_bot'); bo‘sh bo‘lsa umumiy ulashish oynasi ochiladi */
function reportOpen(ctx){
 let d=document.getElementById('fxrep');if(!d){d=document.createElement('div');d.id='fxrep';d.className='fxmodal';document.body.appendChild(d)}
 d.innerHTML=`<div class="fxm-bg" data-fxclose></div><div class="fxm-card" role="dialog" aria-modal="true" aria-labelledby="fxrt"><button class="ibtn fxm-x" data-fxclose aria-label="Yopish">✕</button><span class="eyebrow">Xato haqida xabar</span><h3 id="fxrt">Nimani tuzatish kerak?</h3><p class="note">${esc(ctx.label)}</p><textarea id="fxrtx" rows="4" placeholder="Masalan: jadvaldagi sana noto‘g‘ri, to‘g‘risi 1370-yil"></textarea><div class="row"><button class="btn" id="fxrsend">Telegram orqali yuborish</button><button class="btn ghost" id="fxrcopy">Matnni nusxalash</button></div><p class="note" id="fxrmsg" role="status"></p></div>`;
 d.hidden=false;requestAnimationFrame(()=>d.classList.add('on'));const ta=document.getElementById('fxrtx');ta.focus();
 const msg=()=>`Ethnos xato: ${ctx.label}\n${location.origin&&location.origin!=='null'?location.href:''}\n\n${ta.value.trim()}`;
 document.getElementById('fxrsend').onclick=()=>{if(!ta.value.trim()){document.getElementById('fxrmsg').textContent='Avval xatoni qisqacha yozing.';ta.focus();return}
  const u=REPORT_TG?`https://t.me/${REPORT_TG}?text=${encodeURIComponent(msg())}`:`https://t.me/share/url?url=${encodeURIComponent(location.href)}&text=${encodeURIComponent(msg())}`;window.open(u,'_blank','noopener');document.getElementById('fxrmsg').textContent='Rahmat! Telegram ochildi.'};
 document.getElementById('fxrcopy').onclick=async()=>{try{await navigator.clipboard.writeText(msg());document.getElementById('fxrmsg').textContent='Nusxalandi.'}catch(e){ta.select();document.getElementById('fxrmsg').textContent='Matnni belgilab, nusxalang.'}};
}
function modalClose(id){const d=document.getElementById(id);if(!d)return;d.classList.remove('on');setTimeout(()=>{d.hidden=true},RM?0:200)}
document.addEventListener('click',e=>{if(e.target.closest('#fxrep [data-fxclose]'))modalClose('fxrep');const r=e.target.closest('[data-fxrep]');if(r){const x=gTopics.find(t=>t.id===GS.id);reportOpen({label:x?`${GS.g}-sinf ${GS.s==='u'?'O‘zbekiston':'Jahon'} tarixi · ${x.t} (${x.id})`:'Ethnos'})}});
function fxTopicExtras(){const ft=document.querySelector('#gmain .gft');if(ft&&!ft.querySelector('[data-fxrep]')){const b=document.createElement('button');b.className='btn ghost fxrepb';b.dataset.fxrep='1';b.innerHTML='⚑ Xato haqida xabar berish';ft.appendChild(b)}}

/* ---------- answer feedback (quiz + mock) ---------- */
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
document.addEventListener('click',e=>{
 const q=e.target.closest('#qa .opts [data-o]');if(q&&!q.disabled){setTimeout(()=>{const ok=q.classList.contains('ok');buzz(ok?18:[30,50,30]);q.classList.add(ok?'fx-ok':'fx-bad');act(1);fxBurst(q,ok)},0);return}
 const m=e.target.closest('#mkx [data-mk="opt"]');if(m){buzz(10);act(1)}
 const st=e.target.closest('#mkx [data-mk="start"]');if(st&&st.dataset.id)setLast({mock:st.dataset.id});
},true);
function fxBurst(el,ok){if(RM||!ok)return;const r=el.getBoundingClientRect(),c=document.createElement('div');c.className='fxburst';c.style.left=(r.left+r.width/2)+'px';c.style.top=(r.top+r.height/2)+'px';for(let i=0;i<10;i++){const s=document.createElement('i');s.style.setProperty('--a',(i*36)+'deg');c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),700)}

/* ---------- global search ---------- */
let SIDX=null;
function sIndex(){if(SIDX)return SIDX;const out=[];
 ATP().forEach(t=>{const body=t.x.b.map(gTxt).join(' ');out.push({k:'t',s:t.s,g:t.g,id:t.id,title:t.t,sub:`${t.g}-sinf · ${t.sub}`,n:nrm(t.t),b:nrm(body)})});
 EV.forEach((e,i)=>out.push({k:'e',i,title:ET(e),sub:'Voqea · '+fy(e),n:nrm(ET(e)),b:nrm(ED(e))}));
 return SIDX=out}
function sRun(q){const n=nrm(q);if(n.length<2)return[];const words=n.split(' ');const res=[];
 for(const r of sIndex()){let sc=0;if(r.n.includes(n))sc+=10;else if(words.every(w=>r.n.includes(w)))sc+=6;if(sc===0&&words.every(w=>r.b.includes(w)))sc+=2;if(sc){let snip='';if(sc<6){const p=r.b.indexOf(words[0]);snip=r.b.slice(Math.max(0,p-40),p+90)}res.push([sc,r,snip])}}
 return res.sort((a,b)=>b[0]-a[0]).slice(0,40)}
function hl(s,q){const w=nrm(q).split(' ').filter(x=>x.length>1);let h=esc(s);w.forEach(x=>{const re=new RegExp('('+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');h=h.replace(re,'<mark>$1</mark>')});return h}
function searchOpen(){let d=document.getElementById('fxsearch');if(!d){d=document.createElement('div');d.id='fxsearch';d.className='fxmodal fxsearch';
  d.innerHTML=`<div class="fxm-bg" data-fxclose></div><div class="fxm-card" role="dialog" aria-modal="true" aria-label="Qidiruv"><div class="fxs-in"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="fxsq" placeholder="Mavzu, shaxs, voqea: Amir Temur, 1370, Jadidlar…" autocomplete="off" aria-label="Qidiruv"><button class="ibtn" data-fxclose aria-label="Yopish">✕</button></div><div id="fxsr" class="fxs-res"></div></div>`;
  document.body.appendChild(d);
  let tm=0;d.querySelector('#fxsq').addEventListener('input',e=>{clearTimeout(tm);tm=setTimeout(()=>sRender(e.target.value),120)});
  d.addEventListener('click',e=>{if(e.target.closest('[data-fxclose]')){modalClose('fxsearch');return}const r=e.target.closest('[data-sr]');if(!r)return;const [k,a,b,c]=r.dataset.sr.split('|');modalClose('fxsearch');if(k==='t')openTopic(a,+b,c);else{openEv(+a)}});
  d.addEventListener('keydown',e=>{if(e.key==='Escape')modalClose('fxsearch');if(e.key==='Enter'){const f=d.querySelector('[data-sr]');if(f)f.click()}});}
 d.hidden=false;requestAnimationFrame(()=>d.classList.add('on'));const i=d.querySelector('#fxsq');i.value='';sRender('');setTimeout(()=>i.focus(),30)}
function sRender(q){const el=document.getElementById('fxsr');if(!el)return;if(nrm(q).length<2){el.innerHTML=`<p class="note fxs-hint">Qo‘llanmalardagi ${ATP().length} ta mavzu va ${EV.length} ta voqea ichidan qidiradi.</p>`;return}
 const r=sRun(q);el.innerHTML=r.length?r.map(([sc,x,sn])=>`<button class="fxs-it" data-sr="${x.k==='t'?`t|${x.s}|${x.g}|${x.id}`:`e|${x.i}`}"><small>${esc(x.sub)}</small><b>${hl(x.title,q)}</b>${sn?`<span>…${hl(sn,q)}…</span>`:''}</button>`).join(''):`<p class="note fxs-hint">Hech narsa topilmadi.</p>`}
{const top=document.querySelector('.top .wrap'),th=document.getElementById('theme');if(top&&th){
 const sb=document.createElement('button');sb.className='ibtn fxsb';sb.id='fxsb';sb.setAttribute('aria-label','Qidiruv');sb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';sb.onclick=searchOpen;th.before(sb);
 const st=document.createElement('button');st.className='fxst';st.id='fxst';st.setAttribute('aria-label','Kunlik seriya');st.onclick=()=>go('home');sb.before(st);streakBadge()}}
document.addEventListener('keydown',e=>{if((e.key==='/'&&!/INPUT|TEXTAREA/.test(e.target.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();searchOpen()}});

/* ---------- map place / event search ---------- */
{const card=document.querySelector('#v-map .mapcard');if(card){const w=document.createElement('div');w.className='fxms';w.innerHTML=`<input id="fxmq" placeholder="Joy yoki voqea: Samarqand, Rim, Talas…" autocomplete="off" aria-label="Xaritada qidirish"><div id="fxmr" class="fxmr" hidden></div>`;card.appendChild(w);
 const inp=w.querySelector('#fxmq'),box=w.querySelector('#fxmr');
 const find=q=>{const n=nrm(q);if(n.length<2)return[];const out=[];D.c.forEach((c,i)=>{const nm=cn(c[0]);if(nrm(nm).includes(n)||nrm(c[0]).includes(n))out.push({k:'c',i,t:nm,s:'Mamlakat'})});EV.forEach((e,i)=>{if(nrm(ET(e)).includes(n)||nrm(ED(e)).includes(n))out.push({k:'e',i,t:ET(e),s:fy(e)})});return out.slice(0,8)};
 inp.addEventListener('input',()=>{const r=find(inp.value);box.hidden=!r.length;box.innerHTML=r.map(x=>`<button data-mr="${x.k}|${x.i}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></button>`).join('')});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){const f=box.querySelector('button');if(f)f.click()}if(e.key==='Escape'){box.hidden=true;inp.blur()}});
 inp.addEventListener('pointerdown',e=>e.stopPropagation());box.addEventListener('pointerdown',e=>e.stopPropagation());
 box.addEventListener('click',e=>{const b=e.target.closest('[data-mr]');if(!b)return;const [k,i]=b.dataset.mr.split('|');box.hidden=true;inp.value=b.querySelector('b').textContent;inp.blur();
  if(k==='e')focusEv(+i);else{const p=document.querySelector(`#cty path[data-i="${i}"]`);if(p){const bb=p.getBBox(),k2=Math.min(8,Math.max(1.6,Math.min(W/(bb.width*2.2),H/(bb.height*2.2))));zoomTo(bb.x+bb.width/2,bb.y+bb.height/2,k2);p.classList.add('fxflash');setTimeout(()=>p.classList.remove('fxflash'),1800);mapClick(p)}}});}}

/* ---------- onboarding ---------- */
const OB=[['map','Tarixni xaritada ko‘ring','Davrlar slayderini suring: imperiyalar chegarasi o‘zgaradi. ⛶ tugmasi xaritani to‘liq ekranga ochadi.'],
 ['guide','Sinflar bo‘yicha qo‘llanmalar','Jahon (6–11) va O‘zbekiston tarixi (7–10): jadvallar, xaritalar, atamalar va imtihon savollari.'],
 ['quiz','Imtihon formatida mashq','Dekabr Mock imtihonlari (45 savol, 90 daqiqa), testlar va o‘yinlar. Har kuni 20 ta harakat — seriyangizni saqlang.']];
function obShow(){if(LS.g('ta_onb'))return;let i=0;const d=document.createElement('div');d.id='fxonb';d.className='fxmodal fxonb';document.body.appendChild(d);
 const r=()=>{const [k,h,p]=OB[i];d.innerHTML=`<div class="fxm-bg"></div><div class="fxm-card" role="dialog" aria-modal="true" aria-labelledby="fxoh"><div class="fxo-ic fxo-${k}"></div><span class="eyebrow">${i+1} / ${OB.length}</span><h3 id="fxoh">${h}</h3><p>${p}</p><div class="fxo-dots">${OB.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><div class="row"><button class="btn" id="fxon">${i<OB.length-1?'Keyingi':'Boshlash'}</button><button class="btn ghost" id="fxos">O‘tkazib yuborish</button></div></div>`;
  d.querySelector('#fxon').onclick=()=>{if(i<OB.length-1){i++;r()}else end()};d.querySelector('#fxos').onclick=end;d.querySelector('#fxon').focus()};
 const end=()=>{LS.s('ta_onb','1');d.classList.remove('on');setTimeout(()=>d.remove(),RM?0:220)};
 r();d.hidden=false;requestAnimationFrame(()=>d.classList.add('on'))}
{const _ic=introClose;introClose=function(){_ic();setTimeout(obShow,3600)}}

/* ---------- home card container + boot ---------- */
{const st=document.getElementById('stats');if(st){const c=document.createElement('div');c.id='fxcont';c.className='card fxcont';c.hidden=true;st.before(c)}}
setTimeout(()=>{if(location.hash&&location.hash.length>2)route();contCard();streakBadge();if(SS.g('ta_intro'))setTimeout(obShow,700)},0);

/* ---------- PWA ---------- */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').catch(()=>{})})}
