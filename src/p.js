const D=/*DATA*/null;
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const W=1000,H=W/360*142;
const px=lo=>(lo+180)/360*W,py=la=>(84-la)/142*H;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const SS={g(k){try{return sessionStorage.getItem(k)}catch(e){return null}},s(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=n=>Math.random()*n|0;
const EV=D.ev;EV.forEach((e,i)=>e.i=i);
const hav=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ctyHTML=()=>D.c.map((c,i)=>`<path data-i="${i}" d="${c[1]}"/>`).join('');

/* ---------- til ---------- */
let LANG='uz';
const li=()=>({uz:0,en:1,ru:2})[LANG];
const t=(k,...a)=>{let s=k;if(LANG!=='uz'){const v=D.tr[k];if(v&&v[LANG==='en'?0:1])s=v[LANG==='en'?0:1]}a.forEach((v,i)=>{s=s.split('{'+i+'}').join(v)});return s};
const lz=x=>Array.isArray(x)?x[li()]:x;
const RG=k=>D.reg[k][li()],CT=k=>D.cat[k][li()];
const ET=e=>LANG==='uz'?e.t:e.T[LANG==='en'?0:2];
const ED=e=>LANG==='uz'?e.d:e.T[LANG==='en'?1:3];
const EF=e=>e.F?e.F.map(f=>f[li()]):null;
const cn=n=>LANG==='uz'?(D.uz[n]||n):LANG==='ru'?(D.ru[n]||n):(D.en[n]||n);
const yl=y=>LANG==='uz'?(y<0?`mil. avv. ${-y}-yil`:`${y}-yil`):LANG==='en'?(y<0?`${-y} BCE`:y<1000?`${y} CE`:`${y}`):(y<0?`${-y} г. до н. э.`:`${y} г.`);
const ylS=y=>y<0?(LANG==='uz'?`${-y} avv.`:LANG==='en'?`${-y} BCE`:`${-y} до н. э.`):`${y}`;
const apx=()=>LANG==='uz'?'taxminan ':LANG==='en'?'c. ':'ок. ';
const fy=e=>(e.ap?apx():'')+yl(e.y);
const ys=e=>(e.ap?'~':'')+ylS(e.y);
const eraOf=y=>D.eras.find((e,i)=>y>=e.a&&(y<e.b||i===D.eras.length-1))||D.eras[0];
const wk=e=>`https://en.wikipedia.org/wiki/${e.w}`;

/* statik matnlarni yig'ish (render'dan oldin) */
const sNodes=[],sAttrs=[],sHtml=[];
(function(){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const p=n.parentElement;if(!p||/SCRIPT|STYLE/.test(p.tagName)||p.closest('[data-k]'))continue;const m=n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);if(m[2])sNodes.push([n,m[1],m[2],m[3]])}
 $$('[placeholder],[aria-label]').forEach(el=>['placeholder','aria-label'].forEach(a=>{if(el.hasAttribute(a))sAttrs.push([el,a,el.getAttribute(a)])}));
 $$('[data-k]').forEach(el=>sHtml.push([el,el.dataset.k,el.innerHTML]));
})();
function statics(){
 sNodes.forEach(([n,a,k,b])=>{n.nodeValue=a+t(k)+b});
 sAttrs.forEach(([el,a,k])=>el.setAttribute(a,t(k)));
 sHtml.forEach(([el,key,uzh])=>{el.innerHTML=LANG==='uz'?uzh:(D.tr['H:'+key]||[])[LANG==='en'?0:1]||uzh});
 document.documentElement.lang=LANG;
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===LANG));
}

/* ---------- tema ---------- */
const root=document.documentElement;
const th=LS.g('ta_theme');if(th)root.setAttribute('data-theme',th);
$('#theme').onclick=()=>{const dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);const n=dark?'light':'dark';root.setAttribute('data-theme',n);LS.s('ta_theme',n)};

/* ---------- ko'rinish sozlamasi ---------- */
(function(){
const ACC=['#0b6b74','#2f4fb0','#6a3fd1','#a82a5c','#b9472a','#a56a12','#2e7d4f','#44505a'];
const BG=['#f1f4f3','#f3ecdd','#e4edf7','#e3f1e8','#ece8f7','#f6e8eb','#eceef0','#f6f1d6'];
const PRE=[['Ipak yo‘li','#b9472a','#f3ecdd'],['Fir’avn','#a56a12','#f6f1d6'],['Samarqand','#2f4fb0','#e4edf7'],['Rim','#a82a5c','#f6e8eb'],['Viking','#44505a','#eceef0'],['Amazonka','#2e7d4f','#e3f1e8'],['Sharq','#6a3fd1','#ece8f7']];
const DEF={a:ACC[0],b:BG[0]};
let cur=Object.assign({},DEF),saved=Object.assign({},DEF);
try{const j=JSON.parse(LS.g('ta_look')||'null');if(j&&/^#[0-9a-f]{6}$/i.test(j.a)&&/^#[0-9a-f]{6}$/i.test(j.b)){cur={a:j.a,b:j.b};saved={a:j.a,b:j.b}}}catch(e){}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix=(h,w,p)=>hex(rgb(h).map((v,i)=>v*(1-p)+w[i]*p));
const lum=h=>{const[c1,c2,c3]=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c1+.7152*c2+.0722*c3};
const isDark=()=>root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);
const rs=document.documentElement.style;
function apply(){
 const d=isDark();const isDef=cur.a===DEF.a&&cur.b===DEF.b;
 if(cur.a===DEF.a){['--acc','--acc-ink'].forEach(k=>rs.removeProperty(k))}
 else{const a=d?mix(cur.a,[255,255,255],.35):cur.a;rs.setProperty('--acc',a);rs.setProperty('--acc-ink',lum(a)>.42?'#0b1a1f':'#ffffff')}
 if(d||cur.b===DEF.b){['--bg','--surf2'].forEach(k=>rs.removeProperty(k))}
 else{rs.setProperty('--bg',cur.b);rs.setProperty('--surf2',mix(cur.b,[0,0,0],.05))}
 const sv=$('#lksave');if(sv)sv.disabled=(cur.a===saved.a&&cur.b===saved.b);
 $$('#lka .lk-o').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.c.toLowerCase()===cur.a.toLowerCase())));
 $$('#lkb .lk-o').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.c.toLowerCase()===cur.b.toLowerCase())));
 $$('#lkpre .lk-p').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a===cur.a&&b.dataset.b===cur.b)));
 const ca=$('#lkca'),cb=$('#lkcb');if(ca)ca.value=cur.a;if(cb)cb.value=cur.b;
}
function build(){
 const o=(c,n)=>`<button class="lk-o" role="radio" aria-checked="false" data-c="${c}" style="background:${c}" aria-label="${n} ${c}"></button>`;
 $('#lka').innerHTML=ACC.map(c=>o(c,'Rang')).join('')+`<label class="lk-c"><input type="color" id="lkca" value="${cur.a}" aria-label="${t('O‘z rangingiz')}"><span>${t('O‘z rangingiz')}</span></label>`;
 $('#lkb').innerHTML=BG.map(c=>o(c,'Fon')).join('')+`<label class="lk-c"><input type="color" id="lkcb" value="${cur.b}" aria-label="${t('O‘z rangingiz')}"><span>${t('O‘z rangingiz')}</span></label>`;
 $('#lkpre').innerHTML=PRE.map(p=>`<button class="lk-p" aria-pressed="false" data-a="${p[1]}" data-b="${p[2]}"><i style="background:linear-gradient(135deg,${p[2]} 50%,${p[1]} 50%)"></i>${t(p[0])}</button>`).join('');
}
build();apply();
$('#look').addEventListener('click',e=>{
 const o=e.target.closest('.lk-o');if(o){if(o.parentElement.id==='lka')cur.a=o.dataset.c;else cur.b=o.dataset.c;apply();return}
 const p=e.target.closest('.lk-p');if(p){cur.a=p.dataset.a;cur.b=p.dataset.b;apply()}
});
$('#look').addEventListener('input',e=>{if(e.target.id==='lkca'){cur.a=e.target.value;apply()}if(e.target.id==='lkcb'){cur.b=e.target.value;apply()}});
$('#lksave').onclick=()=>{saved={a:cur.a,b:cur.b};LS.s('ta_look',JSON.stringify(saved));apply();const m=$('#lkmsg');m.textContent=t('Saqlandi ✓');setTimeout(()=>{m.textContent=''},2200)};
$('#lkreset').onclick=()=>{cur=Object.assign({},DEF);saved=Object.assign({},DEF);LS.s('ta_look',JSON.stringify(DEF));apply()};
new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener&&matchMedia('(prefers-color-scheme:dark)').addEventListener('change',apply);
})();

/* ---------- navigatsiya ---------- */
let view='home';
function go(v){
 view=v;
 $$('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 const GRP={map:'map',tl:'map',era:'map',guide:'guide',enc:'guide',quiz:'quiz',study:'quiz',play:'quiz',home:'home'};
 $$('.nav button[data-go]').forEach(b=>b.getAttribute('data-go')===GRP[v]?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $$('.gtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.go===v));
 if(v!=='map'&&document.body.classList.contains('mapfs'))fsSet(false);closeDr();stopPlay();if(typeof gStop==='function')gStop();
 if(v==='map'){mapSize();applySnap(cur)}
 if(v==='tl')tlRender();
 if(v==='enc')encSync();
 if(v==='play')playHome();
 if(v==='quiz')quizSetup();
 if(v==='study'){SD.open=null;SD.cards=null;studyRender()}
 if(v==='guide')guideRender();
 scrollTo({top:0,behavior:RM?'auto':'smooth'});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});

/* ---------- drawer ---------- */
function openEv(i){
 const e=EV[i],er=eraOf(e.y),f=EF(e),dr=$('#dr');
 dr.innerHTML=`<button class="ibtn x" id="dx" aria-label="${t('Yopish')}">✕</button><span class="yr">${fy(e)}</span><h2>${esc(ET(e))}</h2><div class="tags"><span>${RG(e.r)}</span><span>${CT(e.c)}</span><span>${esc(t(er.n))}</span></div><p>${esc(ED(e))}</p>`+
  (f?`<h3 style="font-size:18px;margin-top:18px">${t('Asosiy faktlar')}</h3><ul class="fl">${f.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="vf">✓ ${t('Wikipedia va WorldHistory.org sahifalari bilan solishtirilgan')}</p>`:`<p class="note">${t('Qisqa izoh. Batafsil ma’lumot uchun Wikipedia maqolasiga qarang.')}</p>`)+
  `<p class="note">${t('Koordinata')}: ${e.la.toFixed(2)}°, ${e.lo.toFixed(2)}°</p><div class="row"><button class="btn" id="dmap">${t('Xaritada ko‘rsatish')}</button><a class="btn ghost" style="text-decoration:none" target="_blank" rel="noopener" href="${wk(e)}">Wikipedia (EN)</a></div>`;
 dr.classList.add('on');dr.setAttribute('aria-hidden','false');$('#dbg').classList.add('on');
 $('#dx').onclick=closeDr;$('#dmap').onclick=()=>{closeDr();focusEv(i)};$('#dx').focus();
}
function closeDr(){$('#dr').classList.remove('on');$('#dr').setAttribute('aria-hidden','true');$('#dbg').classList.remove('on')}
$('#dbg').onclick=closeDr;
addEventListener('keydown',e=>{if(e.key==='Escape')closeDr()});

/* ---------- xarita ---------- */
const nameIdx={};D.c.forEach((c,i)=>nameIdx[c[0]]=i);
const snapMap=D.snaps.map(s=>{const m={};s.p.forEach((p,pi)=>p.m.forEach(n=>{if(n in nameIdx)m[nameIdx[n]]=pi}));return m});
$('#cty').innerHTML=ctyHTML();
const paths=$$('#cty path');
let cur=0,K=1,TX=0,TY=0,showAll=false,showSilk=false,timer=null;
const svg=$('#map'),vp=$('#vp');
let VH=H;const kMin=()=>Math.max(1,VH/H);
const clampV=()=>{K=Math.min(14,Math.max(kMin(),K));TX=Math.min(0,Math.max(W-W*K,TX));TY=Math.min(0,Math.max(VH-H*K,TY))};
function paint(anim){vp.classList.toggle('anim',!!anim&&!RM);clampV();vp.style.transform=`translate(${TX}px,${TY}px) scale(${K})`;scaleMarks()}
function scaleMarks(){const r=svg.getBoundingClientRect();if(!r.width)return;const sc=(W/r.width)/K;$$('#map .sc').forEach(g=>g.setAttribute('transform','scale('+sc+')'))}
function mapSize(){const r=svg.getBoundingClientRect();if(r.width&&r.width<700&&K===1&&!mapSize.d){mapSize.d=1;K=1.9;TX=-W*.52*K+W/2;TY=-H*.36*K+H/2}paint(false)}
addEventListener('resize',scaleMarks);
function zoomAt(sx,sy,f,anim){const k2=Math.min(14,Math.max(kMin(),K*f));if(k2===K)return;TX=sx-(sx-TX)*(k2/K);TY=sy-(sy-TY)*(k2/K);K=k2;paint(anim)}
function zoomTo(x,y,k){K=Math.max(k,kMin());TX=W/2-x*K;TY=VH/2-y*K;paint(true)}
$('#zin').onclick=()=>zoomAt(W/2,VH/2,1.7,true);$('#zout').onclick=()=>zoomAt(W/2,VH/2,1/1.7,true);
$('#zrs').onclick=()=>{if(document.body.classList.contains('mapfs')){fsFit(true);return}K=1;TX=TY=0;mapSize.d=0;paint(true);if(svg.getBoundingClientRect().width<700)setTimeout(mapSize,0)};
const toU=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*VH]};
svg.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=toU(e);zoomAt(x,y,Math.exp(-e.deltaY*.0018),false)},{passive:false});

/* ---------- To'liq ekran xarita ---------- */
const mapWrap=$('.maplay>div'),miCard=$('#mi'),miHome=miCard.parentNode,miNext=miCard.nextSibling;
function fsFit(anim){const r=svg.getBoundingClientRect();if(!r.width)return;VH=W*r.height/r.width;svg.setAttribute('viewBox',`0 0 ${W} ${VH.toFixed(2)}`);$('#map .sea').setAttribute('height',Math.max(H,VH));const k=kMin()*(VH/H>1.05?1:1.15);K=k;TX=W/2-W*.6*K;TY=VH/2-H*.42*K;paint(!!anim)}
function fsSet(on){
 const b=document.body;if(on===b.classList.contains('mapfs'))return;
 b.classList.toggle('mapfs',on);$('#zfs').setAttribute('aria-pressed',on);$('#zfs').innerHTML=on?FS_OUT:FS_IN;$('#zfs').setAttribute('aria-label',on?'To‘liq ekrandan chiqish':'To‘liq ekran');
 if(on){mapWrap.appendChild(miCard);miCard.classList.add('fsinfo');miCard.classList.remove('show');
  try{const rq=mapWrap.requestFullscreen||mapWrap.webkitRequestFullscreen;if(rq)rq.call(mapWrap).catch&&rq.call(mapWrap).catch(()=>{})}catch(e){}
  requestAnimationFrame(()=>requestAnimationFrame(()=>fsFit(false)))}
 else{miCard.classList.remove('fsinfo','show');miHome.insertBefore(miCard,miNext);
  try{const fe=document.fullscreenElement||document.webkitFullscreenElement;if(fe)(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}
  VH=H;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);$('#map .sea').setAttribute('height',H);K=1;TX=TY=0;mapSize.d=0;requestAnimationFrame(()=>{paint(false);mapSize()})}
}
const FS_IN='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
const FS_OUT='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
{const z=$('.zoom');const bt=document.createElement('button');bt.id='zfs';bt.className='zfs';bt.setAttribute('aria-label','To‘liq ekran');bt.setAttribute('aria-pressed','false');bt.innerHTML=FS_IN;z.insertBefore(bt,z.firstChild);bt.onclick=()=>fsSet(!document.body.classList.contains('mapfs'));
 const x=document.createElement('button');x.className='fsx';x.setAttribute('aria-label','Yopish');x.innerHTML='×';x.onclick=()=>miCard.classList.remove('show');miCard.before?0:0;
 miCard.addEventListener('click',e=>{if(e.target.closest('.fsx'))miCard.classList.remove('show')});
 window.__fsx=x;}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('mapfs'))fsSet(false)});
document.addEventListener('webkitfullscreenchange',()=>{if(!document.webkitFullscreenElement&&document.body.classList.contains('mapfs'))fsSet(false)});
addEventListener('resize',()=>{if(document.body.classList.contains('mapfs'))requestAnimationFrame(()=>fsFit(false))});
document.addEventListener('keydown',e=>{if(view!=='map'||/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||'')))return;
 const st=60/K;
 if(e.key==='Escape'&&document.body.classList.contains('mapfs')&&!$('#dr').classList.contains('on'))fsSet(false);
 else if(e.key==='f'||e.key==='F')fsSet(!document.body.classList.contains('mapfs'));
 else if(e.key==='+'||e.key==='=')zoomAt(W/2,VH/2,1.4,true);else if(e.key==='-'||e.key==='_')zoomAt(W/2,VH/2,1/1.4,true);
 else if(e.key==='ArrowLeft'){TX+=60;paint(true)}else if(e.key==='ArrowRight'){TX-=60;paint(true)}else if(e.key==='ArrowUp'){TY+=60;paint(true)}else if(e.key==='ArrowDown'){TY-=60;paint(true)}else return;e.preventDefault()});
svg.addEventListener('dblclick',e=>{const[x,y]=toU(e);zoomAt(x,y,e.shiftKey?1/1.8:1.8,true)});
const ptrs=new Map();let moved=0,pd=0;
svg.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(ptrs.size===2){const[a,b]=[...ptrs.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
addEventListener('pointermove',e=>{
 if(!ptrs.has(e.pointerId))return;const o=ptrs.get(e.pointerId),r=svg.getBoundingClientRect(),f=W/r.width;
 if(ptrs.size===1){const dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);TX+=dx*f;TY+=dy*f;ptrs.set(e.pointerId,[e.clientX,e.clientY]);paint(false)}
 else if(ptrs.size===2){ptrs.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);moved+=10;if(pd){const cx=((a[0]+b[0])/2-r.left)*f,cy=((a[1]+b[1])/2-r.top)*f;zoomAt(cx,cy,d/pd,false)}pd=d}
});
const pend=e=>{if(!ptrs.has(e.pointerId))return;const was=moved<6&&ptrs.size===1;ptrs.delete(e.pointerId);if(was&&e.type==='pointerup'){mapClick(document.elementFromPoint(e.clientX,e.clientY))}};
addEventListener('pointerup',pend);addEventListener('pointercancel',pend);
svg.addEventListener('mouseover',e=>{const p=e.target.closest('#cty path');if(!p)return;const ci=+p.dataset.i,pi=snapMap[cur][ci];showTT(cn(D.c[ci][0])+(pi==null?'':' · '+t(D.snaps[cur].p[pi].n)))});
svg.addEventListener('mousemove',e=>{const x=$('#tt');x.style.left=Math.min(innerWidth-250,e.clientX+14)+'px';x.style.top=(e.clientY+14)+'px'});
svg.addEventListener('mouseleave',()=>$('#tt').style.opacity=0);
let ttT;function hideTT(){const x=$('#tt');if(x)x.style.opacity=0}
function showTT(h){const x=$('#tt');x.textContent=h;x.style.opacity=1;clearTimeout(ttT);if(matchMedia('(hover:none)').matches)ttT=setTimeout(hideTT,2200)}
addEventListener('scroll',hideTT,{passive:true});addEventListener('touchmove',hideTT,{passive:true});addEventListener('wheel',hideTT,{passive:true});
let selEl=null,selMk=null,selCi=null;
function mapClick(el){if(document.body.classList.contains('mapfs'))setTimeout(()=>{if(miCard.innerHTML.trim()){if(!miCard.querySelector('.fsx'))miCard.prepend(window.__fsx);miCard.classList.add('show')}},0);
 if(!el)return;
 const m=el.closest&&el.closest('.mkr');
 if(m&&svg.contains(m)){openEv(+m.dataset.e);return}
 const p=el.closest&&el.closest('#cty path');
 if(p&&svg.contains(p))countryInfo(+p.dataset.i,p)
}
const nearest=(la,lo,n)=>EV.map(e=>[hav(la,lo,e.la,e.lo),e]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);
function countryInfo(ci,el){
 if(selEl)selEl.classList.remove('sel');selEl=el;selCi=ci;el.classList.add('sel');
 const s=D.snaps[cur],pi=snapMap[cur][ci],b=el.getBBox(),lo=(b.x+b.width/2)/W*360-180,la=84-(b.y+b.height/2)/H*142,pol=pi==null?null:s.p[pi];
 $('#mi').innerHTML=`<span class="eyebrow">${t('{0} atrofida',yl(s.y))}</span><h3 style="font-size:24px;margin:4px 0 6px">${esc(cn(D.c[ci][0]))}</h3>`+
  (pol?`<p><b>${esc(t(pol.n))}</b>${pol.note?' · '+esc(t(pol.note)):''}</p>`:`<p class="note">${t('Bu davr xaritasida bu hudud alohida birlik sifatida ko‘rsatilmagan.')}</p>`)+
  `<p class="note" style="margin-top:10px">${t('Yaqin voqealar:')}</p><ul class="near">${nearest(la,lo,3).map(e=>`<li><button data-ev="${e.i}"><b>${esc(ET(e))}</b><span class="yr">${fy(e)}</span></button></li>`).join('')}</ul>`;
}
$('#mi').addEventListener('click',e=>{const b=e.target.closest('[data-ev]');if(b)openEv(+b.dataset.ev)});
function snapInfo(){const s=D.snaps[cur];selCi=null;$('#mi').innerHTML=`<span class="eyebrow">${yl(s.y)}</span><h3 style="font-size:24px;margin:4px 0 8px">${esc(t(s.k))}</h3><p>${esc(t(s.s))}</p><p class="note" style="margin-top:10px">${t('Mamlakatni bosing: o‘sha davrdagi holati va yaqin voqealar ko‘rinadi.')}</p>`;if(selEl){selEl.classList.remove('sel');selEl=null}}
function applySnap(i){
 cur=i;const s=D.snaps[i],m=snapMap[i];
 paths.forEach((el,ci)=>{const pi=m[ci];el.setAttribute('class',pi==null?'':'p'+s.p[pi].c);if(pi==null)el.removeAttribute('data-p');else el.dataset.p=pi});
 $('#sl').value=i;$('#badge').innerHTML=`${yl(s.y)} <small>· ${esc(t(s.k))}</small>`;
 $('#ticks').innerHTML=D.snaps.map((x,j)=>`<button data-t="${j}" aria-current="${j===i}">${ylS(x.y)}</button>`).join('');
 $('#legend').innerHTML=s.p.map((p,pi)=>`<li data-p="${pi}"><i class="sw p${p.c}"></i>${esc(t(p.n))}</li>`).join('');
 renderMarks();snapInfo();
}
$('#legend').addEventListener('mouseover',e=>{const l=e.target.closest('li');if(!l)return;svg.classList.add('hv');paths.forEach(p=>p.classList.toggle('hl',p.dataset.p===l.dataset.p))});
$('#legend').addEventListener('mouseleave',()=>{svg.classList.remove('hv');paths.forEach(p=>p.classList.remove('hl'))});
function renderMarks(){
 const sy=D.snaps[cur].y,py0=cur?D.snaps[cur-1].y:-1e9;
 $('#mk').innerHTML=EV.map(e=>{if(!(showAll||e.y<=sy))return'';const nw=e.y>py0&&e.y<=sy;return`<g class="mkr ${nw?'new':'old'}${selMk===e.i?' sel':''}" data-e="${e.i}" transform="translate(${px(e.lo).toFixed(1)} ${py(e.la).toFixed(1)})"><title>${esc(ET(e))}</title><g class="sc"><circle class="ring" r="5"/><circle class="dot" r="5"/></g></g>`}).join('');
 renderSilk();scaleMarks();
}
const silkPts=()=>D.silk.pts.map(p=>[px(p[2]),py(p[1]),p[0]]);
function renderSilk(){
 const g=$('#silk');if(!showSilk){g.innerHTML='';return}
 const pts=silkPts();let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],mx=(a[0]+b[0])/2,my=Math.min(a[1],b[1])-8;d+=`Q${mx.toFixed(1)} ${my.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`}
 g.innerHTML=`<path class="silk-l" d="${d}"/>`+pts.map(p=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><g class="sc"><circle class="sc-c" r="4"/><text class="sc-t" x="7" y="-6">${esc(t(p[2]))}</text></g></g>`).join('')+(RM?'':`<g class="sc-m"><circle class="cv" r="3.2"><animateMotion dur="16s" repeatCount="indefinite" path="${d}"/></circle></g>`);
}
function focusEv(i){
 const e=EV[i];go('map');showAll=true;$('#tall').setAttribute('aria-pressed','true');selMk=i;
 let bi=0,bd=1e9;D.snaps.forEach((s,j)=>{const d=Math.abs(s.y-e.y);if(d<bd){bd=d;bi=j}});
 applySnap(bi);setTimeout(()=>zoomTo(px(e.lo),py(e.la),4.5),60);
 const f=EF(e);
 $('#mi').innerHTML=`<span class="yr">${fy(e)}</span><h3 style="font-size:24px;margin:4px 0 8px">${esc(ET(e))}</h3><p>${esc(ED(e))}</p><div class="row"><button class="btn ghost" data-ev="${i}">${t('Batafsil')}</button></div>`;
}
$('#sl').oninput=e=>applySnap(+e.target.value);
$('#ticks').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){stopPlay();applySnap(+b.dataset.t)}});
$('#tsilk').onclick=e=>{showSilk=!showSilk;e.currentTarget.setAttribute('aria-pressed',showSilk);renderSilk();scaleMarks();if(showSilk){K=2.2;TX=-px(75)*K+W/2;TY=-py(38)*K+H/2;paint(true)}};
$('#tall').onclick=e=>{showAll=!showAll;e.currentTarget.setAttribute('aria-pressed',showAll);renderMarks()};
function stopPlay(){if(timer){clearInterval(timer);timer=null;$('#play').textContent=t('Boshlash')}}
$('#play').onclick=()=>{if(timer){stopPlay();return}$('#play').textContent=t('To‘xtatish');if(cur>=D.snaps.length-1)applySnap(0);timer=setInterval(()=>{if(cur>=D.snaps.length-1){stopPlay();return}applySnap(cur+1)},2600)};

/* ---------- bosh sahifa ---------- */
$('#hc').innerHTML=ctyHTML();
$('#hk').innerHTML=EV.map((e,i)=>`<g class="mkr" transform="translate(${px(e.lo).toFixed(1)} ${py(e.la).toFixed(1)})"><g transform="scale(.85)"><circle class="ring" r="5" style="animation-delay:${(i*.37%3).toFixed(2)}s"/><circle class="dot" r="5"/></g></g>`).join('');
const ic={map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',tl:'<path d="M3 12h18"/><circle cx="7" cy="12" r="2"/><circle cx="14" cy="12" r="2"/><path d="M7 10V6M14 14v4"/>',era:'<rect x="3" y="5" width="18" height="5" rx="1"/><rect x="3" y="14" width="12" height="5" rx="1"/>',enc:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M8 8h7M8 12h7"/>',study:'<path d="M4 6l8-3 8 3-8 3z"/><path d="M7 9v5c0 1.5 2.2 3 5 3s5-1.5 5-3V9"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',play:'<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4M16 12h.01M18 14h.01"/>',src:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg>`;
const yMin=Math.min(...EV.map(e=>e.y)),yMax=Math.max(...EV.map(e=>e.y));
let dayI=Math.floor(Date.now()/864e5)%EV.length;
function homeRender(){
 $('#feat').innerHTML=[['map','Xarita','Davrlar kesimida o‘zgaruvchan dunyo xaritasi, Ipak yo‘li va voqea nuqtalari.'],['tl','Vaqt chiziqlari','Hududlarni yonma-yon taqqoslash.'],['era','Davrlar','Qadimgi dunyodan eng yangi davrgacha.'],['enc','Ensiklopediya','Qidiruv, saralash va batafsil kartalar.'],['study','Imtihon','Mavzular bo‘yicha qo‘llanma, sanalar, atamalar va savollar.'],['quiz','Testlar','Savollar, izohlar va xatolar tahlili.'],['play','O‘yinlar','Xronologiya, xarita, viktorina, xotira.']].map(f=>`<button data-go="${f[0]}">${ico(f[0])}<h3>${t(f[1])}</h3><p>${t(f[2])}</p></button>`).join('');
 $('#stats').innerHTML=[[EV.length,'voqea'],[Object.keys(D.reg).length,'hudud'],[yMax-yMin,'yillik tarix'],[D.gu?Object.keys(D.gu).length+Object.keys(D.gd).length:0,'sinf qo‘llanma']].map(s=>`<div class="stat"><b data-n="${s[0]}">${s[0]}</b><span>${t(s[1])}</span></div>`).join('');
 $('#strip').innerHTML=D.eras.map((e,i)=>`<i class="p${[7,5,2,1][i]}" style="background:var(--c);width:${(e.b-e.a)/5025*100}%;animation-delay:${i*.15}s" title="${esc(t(e.n))}"></i>`).join('');
 $('#striplab').textContent=D.eras.map(e=>t(e.n)).join(' → ');
 dayEv(dayI);
}
function counters(){$$('.stat b').forEach(b=>{const n=+b.dataset.n;if(RM){b.textContent=n;return}b.textContent=0;const t0=performance.now();(function f(x){const p=Math.min(1,(x-t0)/1100);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})}
function dayEv(i){dayI=i;const e=EV[i];$('#dayev').innerHTML=`<h3 style="font-size:24px;margin:6px 0">${esc(ET(e))}</h3><span class="yr">${fy(e)}</span><p style="margin-top:6px">${esc(ED(e))}</p><div class="row"><button class="btn" data-fev="${i}">${t('Xaritada')}</button><button class="btn ghost" data-ev="${i}">${t('Batafsil')}</button></div>`}
$('#rnd').onclick=()=>dayEv(rnd(EV.length));
$('#dayev').addEventListener('click',e=>{const a=e.target.closest('[data-fev]');if(a)focusEv(+a.dataset.fev);const b=e.target.closest('[data-ev]');if(b)openEv(+b.dataset.ev)});
$('#hs').onsubmit=e=>{e.preventDefault();$('#eq').value=$('#hq').value;encState.q=$('#hq').value.trim().toLowerCase();go('enc')};

/* ---------- vaqt chiziqlari ---------- */
const TL={ppy:.5,regs:new Set(Object.keys(D.reg)),cats:new Set(Object.keys(D.cat))};
const rcol={eu:7,me:2,ca:5,sa:9,ea:1,af:3,am:10};
function tlChips(){
 $('#tlch').innerHTML=Object.keys(D.reg).map(k=>`<button class="chip" data-r="${k}" aria-pressed="${TL.regs.has(k)}">${RG(k)}</button>`).join('')+'<span style="width:12px"></span>'+Object.keys(D.cat).map(k=>`<button class="chip" data-c="${k}" aria-pressed="${TL.cats.has(k)}">${CT(k)}</button>`).join('');
}
$('#tlch').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);const set=b.dataset.r?TL.regs:TL.cats,k=b.dataset.r||b.dataset.c;on?set.add(k):set.delete(k);tlRender()});
const tlz=f=>{const box=$('#tlbox'),c=(box.scrollLeft+box.clientWidth/2-104)/TL.ppy;TL.ppy=Math.min(2.4,Math.max(.2,TL.ppy*f));tlRender();box.scrollLeft=c*TL.ppy+104-box.clientWidth/2};
$('#tlp').onclick=()=>tlz(1.4);$('#tlm').onclick=()=>tlz(1/1.4);
$('#tlbox').addEventListener('click',e=>{const b=e.target.closest('[data-ev]');if(b)openEv(+b.dataset.ev)});
function tlRender(){
 tlChips();
 const a=-2750,b=2060,ppy=TL.ppy,L=104,w=(b-a)*ppy+L+40,x=y=>L+(y-a)*ppy,step=ppy<.3?1000:ppy<1.1?500:250;
 let h=`<div class="tl-in" style="width:${w}px"><div class="ruler">`,g='';
 for(let y=Math.ceil(a/step)*step;y<=b;y+=step){h+=`<div class="tk" style="left:${x(y)}px">${ylS(y)}</div>`;g+=`<div class="gl" style="left:${x(y)}px"></div>`}
 h+='</div>'+g;
 for(const r of Object.keys(D.reg)){
  if(!TL.regs.has(r))continue;
  const list=EV.filter(e=>e.r===r&&TL.cats.has(e.c)).sort((p,q)=>p.y-q.y),ends=[];
  const items=list.map(e=>{const xx=x(e.y),wl=ET(e).length*6.6+54;let row=ends.findIndex(v=>v<=xx-6);if(row<0){row=ends.length;ends.push(0)}ends[row]=xx+wl;return`<button class="te" data-ev="${e.i}" style="left:${(xx-6).toFixed(0)}px;top:${12+row*30}px;--c:var(--p${rcol[r]})"><i></i><span><small>${ys(e)}</small> ${esc(ET(e))}</span></button>`}).join('');
  h+=`<div class="ln" style="height:${Math.max(48,24+ends.length*30)}px"><div class="lh">${RG(r)}</div>${items}</div>`;
 }
 $('#tlbox').innerHTML=h+'</div>';
}

/* ---------- davrlar ---------- */
function eraRender(){
 $('#eras').innerHTML=D.eras.map((er,i)=>{
  const list=EV.filter(e=>eraOf(e.y)===er).sort((p,q)=>p.y-q.y),lo=Math.max(er.a,-2750),hi=er.b;
  const dots=list.map(e=>`<i class="p${rcol[e.r]}" style="--c:var(--p${rcol[e.r]});left:${((e.y-lo)/(hi-lo)*100).toFixed(1)}%;animation-delay:${(.1+Math.random()*.6).toFixed(2)}s" title="${esc(ET(e))}"></i>`).join('');
  return`<article class="card era"><span class="yr">${ylS(er.a<-2750?-3000:er.a)} — ${er.b>2000?t('bugun'):ylS(er.b)}</span><h3>${esc(t(er.n))}</h3><p style="margin-top:6px">${esc(t(er.d))}</p><div class="eb">${dots}</div><p class="note">${t('{0} ta voqea',list.length)}</p><div class="row"><button class="btn ghost" data-ex="${i}">${t('Voqealar ro‘yxati')}</button><button class="btn ghost" data-em="${i}">${t('Xaritada')}</button></div><ul id="el${i}" hidden>${list.map(e=>`<li><button data-ev="${e.i}"><span class="yr">${ys(e)}</span><span>${esc(ET(e))}</span></button></li>`).join('')}</ul></article>`}).join('');
}
$('#eras').addEventListener('click',e=>{
 const x=e.target.closest('[data-ex]');if(x){const u=$('#el'+x.dataset.ex);u.hidden=!u.hidden;x.textContent=u.hidden?t('Voqealar ro‘yxati'):t('Yashirish');return}
 const m=e.target.closest('[data-em]');if(m){const er=D.eras[+m.dataset.em],mid=(er.a<-2750?-1200:er.a)+((Math.min(er.b,2000))-(er.a<-2750?-1200:er.a))*.6;let bi=0,bd=1e9;D.snaps.forEach((s,j)=>{const d=Math.abs(s.y-mid);if(d<bd){bd=d;bi=j}});go('map');applySnap(bi);return}
 const v=e.target.closest('[data-ev]');if(v)openEv(+v.dataset.ev)});

/* ---------- ensiklopediya ---------- */
const encState={q:'',r:'',c:''};
function encChips(){
 $('#ech').innerHTML=`<button class="chip" data-r="" aria-pressed="${!encState.r}">${t('Barcha hududlar')}</button>`+Object.keys(D.reg).map(k=>`<button class="chip" data-r="${k}" aria-pressed="${encState.r===k}">${RG(k)}</button>`).join('');
 $('#ecc').innerHTML=`<button class="chip" data-c="" aria-pressed="${!encState.c}">${t('Barcha turlar')}</button>`+Object.keys(D.cat).map(k=>`<button class="chip" data-c="${k}" aria-pressed="${encState.c===k}">${CT(k)}</button>`).join('');
}
const hook=(sel,key,attr)=>$(sel).addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;encState[key]=b.dataset[attr];encSync()});
hook('#ech','r','r');hook('#ecc','c','c');
$('#eq').addEventListener('input',e=>{encState.q=e.target.value.trim().toLowerCase();encSync()});
$('#egrid').addEventListener('click',e=>{const b=e.target.closest('[data-ev]');if(b)openEv(+b.dataset.ev)});
function encSync(){
 encChips();const q=encState.q;
 const list=EV.filter(e=>(!encState.r||e.r===encState.r)&&(!encState.c||e.c===encState.c)&&(!q||(ET(e)+' '+ED(e)+' '+ys(e)+' '+RG(e.r)).toLowerCase().includes(q))).sort((a,b)=>a.y-b.y);
 $('#ecount').textContent=t('{0} ta voqea topildi',list.length);
 $('#egrid').innerHTML=list.map((e,i)=>`<button class="ev" data-ev="${e.i}" style="animation-delay:${Math.min(i,12)*30}ms"><span class="yr">${fy(e)}</span><h3>${esc(ET(e))}</h3><p>${RG(e.r)} · ${CT(e.c)}${e.F?' · ✓':''}</p></button>`).join('')||`<p class="note">${t('Hech narsa topilmadi.')}</p>`;
}

/* ---------- Testlar ---------- */
const SILKSET=new Set(['Alexander_the_Great','Battle_of_Talas','House_of_Wisdom','Avicenna','Genghis_Khan','Mongol_conquest_of_Khwarezmia','Siege_of_Baghdad_(1258)','Timur','Battle_of_Ankara','Ulugh_Beg_Observatory','First_Battle_of_Panipat','Cai_Lun','Zheng_He','Fall_of_Constantinople','History_of_Uzbekistan','Maurya_Empire']);
const TOPICS=[['all','Barcha davrlar',()=>true],['qad','Qadimgi dunyo',e=>eraOf(e.y).id==='qad'],['orta','O‘rta asrlar',e=>eraOf(e.y).id==='orta'],['yangi','Yangi davr',e=>eraOf(e.y).id==='yangi'],['eng','Eng yangi davr',e=>eraOf(e.y).id==='eng'],['silk','Markaziy Osiyo va Ipak yo‘li',e=>SILKSET.has(e.w)],['exam','Imtihon savollari (qo‘llanmadan, o‘zbekcha)',e=>true]];
const QSET={topic:'all',n:10};
let QR=null;
const bestT=()=>{try{return JSON.parse(LS.g('ta_tests')||'{}')}catch(e){return{}}};
function quizSetup(){
 QR=null;const b=bestT();
 $('#qa').innerHTML=`<div class="card" style="max-width:760px"><b>${t('Mavzu')}</b><div class="chips tp" id="qtp">${TOPICS.map(x=>`<button class="chip" data-tp="${x[0]}" aria-pressed="${QSET.topic===x[0]}">${t(x[1])}${b[x[0]]!=null?` · ${b[x[0]]}%`:''}</button>`).join('')}</div><b>${t('Savollar soni')}</b><div class="chips tp" id="qn">${[10,15,20].map(n=>`<button class="chip" data-n="${n}" aria-pressed="${QSET.n===n}">${n}</button>`).join('')}</div><p class="note">${t('Savollar: sana, hudud, «qaysi biri oldin», voqea turi va asosiy faktlar bo‘yicha. Yonidagi foiz — eng yaxshi natijangiz.')}</p><div class="row"><button class="btn" id="qgo">${t('Testni boshlash')}</button></div></div>`;
 $('#qtp').onclick=e=>{const c=e.target.closest('[data-tp]');if(c){QSET.topic=c.dataset.tp;$$('#qtp .chip').forEach(x=>x.setAttribute('aria-pressed',x===c))}};
 $('#qn').onclick=e=>{const c=e.target.closest('[data-n]');if(c){QSET.n=+c.dataset.n;$$('#qn .chip').forEach(x=>x.setAttribute('aria-pressed',x===c))}};
 $('#qgo').onclick=()=>quizStart();
}
function mkQ(kind,e,pool,used){
 const others=ex=>shuffle(pool.filter(x=>x!==ex));
 if(kind==='year'){if(e.ap)return null;const sp=e.y<-500?260:e.y<500?120:e.y<1500?60:25,s=new Set([e.y]);let g=0;while(s.size<4&&g++<60){const d=(1+rnd(4))*Math.max(5,Math.round(sp*(.3+Math.random())))*(Math.random()<.5?-1:1),v=e.y+d;if(v<=2027&&v!==0)s.add(v)}if(s.size<4)return null;return{p:t('Qaysi yilda: {0}?',ET(e)),o:shuffle([...s]).map(v=>({l:yl(v),ok:v===e.y})),e:e.i}}
 if(kind==='region'){const rs=shuffle(Object.keys(D.reg).filter(r=>r!==e.r)).slice(0,3).concat(e.r);return{p:t('Qaysi hududda sodir bo‘lgan: {0}?',ET(e)),o:shuffle(rs).map(r=>({l:RG(r),ok:r===e.r})),e:e.i}}
 if(kind==='earlier'){const f=others(e).find(x=>Math.abs(x.y-e.y)>40);if(!f)return null;return{p:t('Qaysi voqea oldinroq sodir bo‘lgan?'),o:shuffle([e,f]).map(x=>({l:ET(x),ok:x.y===Math.min(e.y,f.y)})),e:e.i}}
 if(kind==='cat'){const oth=others(e).filter(x=>x.c!==e.c).slice(0,3);if(oth.length<3)return null;return{p:t('Quyidagilardan qaysi biri «{0}» turiga kiradi?',CT(e.c)),o:shuffle([e,...oth]).map(x=>({l:ET(x),ok:x===e})),e:e.i}}
 return null;
}
function quizStart(wrongOnly){
 let qs;
 if(!wrongOnly&&QSET.topic==='exam'){const all=ST.flatMap(x=>x.q.map(y=>({b:x.b,t:x.t,q:y[0],a:y[1]})));qs=shuffle(all).slice(0,QSET.n).map(x=>{const ds=shuffle(all.filter(y=>y.b===x.b&&y.a!==x.a)).slice(0,3);return{p:x.q,o:shuffle([x,...ds]).map(y=>({l:y.a,ok:y===x})),e:null,x:x.t+': '+x.a}})}
 else if(wrongOnly){qs=QR.wrong.map(q=>({...q,o:shuffle(q.o)}))}
 else{
  const tp=TOPICS.find(x=>x[0]===QSET.topic),pool=EV.filter(tp[2]),n=Math.min(QSET.n,Math.max(8,pool.length*2));qs=[];
  const cur=shuffle(D.qb.filter(q=>pool.some(e=>e.w===q.w))).slice(0,Math.round(n*.35)).map(q=>{const e=EV.find(x=>x.w===q.w);return{p:lz(q.q),o:shuffle(q.o.map((o,i)=>({l:lz(o),ok:i===q.a}))),e:e.i,cu:1}});
  qs=cur;const used=new Set(cur.map(q=>q.e+'c'));let g=0;
  const kinds=['year','region','earlier','cat'];
  while(qs.length<n&&g++<400){const e=pool[rnd(pool.length)],k=kinds[rnd(4)];if(QSET.topic==='silk'&&k==='region')continue;const key=e.i+k;if(used.has(key))continue;const q=mkQ(k,e,pool,used);if(q){used.add(key);qs.push(q)}}
  qs=shuffle(qs);
 }
 QR={qs,i:0,score:0,wrong:[]};quizAsk();
}
function quizAsk(){
 const q=QR.qs[QR.i],N=QR.qs.length;let done=false;
 $('#qa').innerHTML=`<div class="qs"><div class="qh"><span>${t('Savol {0}/{1}',QR.i+1,N)}</span><span>${t('To‘g‘ri: {0}',QR.score)}</span></div><div class="pg"><i style="width:${QR.i/N*100}%"></i></div><div class="qq">${esc(q.p)}</div><div class="opts">${q.o.map((o,i)=>`<button data-o="${i}">${esc(o.l)}</button>`).join('')}</div><div id="qf"></div></div>`;
 requestAnimationFrame(()=>{const p=$('#qa .pg i');if(p)p.style.width=(QR.i+0)/N*100+'%'});
 $('#qa .opts').onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b||done)return;done=true;const i=+b.dataset.o,ok=q.o[i].ok;
  $$('#qa .opts button').forEach((x,j)=>{x.disabled=true;if(q.o[j].ok)x.classList.add('ok');else if(j===i)x.classList.add('bad')});
  if(ok)QR.score++;else QR.wrong.push(q);
  const e=q.e==null?null:EV[q.e],f=e?EF(e):null;
  $('#qf').innerHTML=`<p><b>${ok?t('To‘g‘ri!'):t('Noto‘g‘ri.')}</b></p><div class="qx">${e?`<b>${esc(ET(e))}</b> · <span class="yr">${fy(e)}</span><br>${esc(ED(e))}${f?`<br><br>${esc(f[0])}`:''} <a target="_blank" rel="noopener" href="${wk(e)}">Wikipedia</a>`:esc(q.x)}</div><div class="row"><button class="btn" id="qnx">${QR.i+1<N?t('Keyingi'):t('Natijani ko‘rish')}</button></div>`;
  $('#qa .pg i').style.width=(QR.i+1)/N*100+'%';
  $('#qnx').onclick=()=>{QR.i++;QR.i<N?quizAsk():quizEnd()};$('#qnx').focus()};
}
function quizEnd(){
 const N=QR.qs.length,pc=Math.round(QR.score/N*100),msg=pc>=90?'A’lo natija! Siz tarixni yaxshi bilasiz.':pc>=70?'Yaxshi natija. Xatolarni ko‘rib chiqing.':pc>=50?'O‘rtacha natija. Davrlar va xaritani yana o‘rganing.':'Hozircha qiyin bo‘ldi. Ensiklopediyani ko‘rib, qayta urinib ko‘ring.';
 const b=bestT(),prev=b[QSET.topic],isB=!QR.retry&&(prev==null||pc>prev);if(isB){b[QSET.topic]=pc;LS.s('ta_tests',JSON.stringify(b))}
 $('#qa').innerHTML=`<div class="res"><h3 style="font-size:26px">${t('Natija')}</h3><div class="big">${pc}%</div><p>${t('{0} / {1} to‘g‘ri',QR.score,N)}</p><p style="margin-top:8px">${t(msg)}</p>${isB?`<p style="font-weight:700;color:var(--gold);margin-top:6px">${t('Yangi rekord!')}</p>`:''}<div class="row">${QR.wrong.length?`<button class="btn" id="qre">${t('Xatolar ustida ishlash')} (${QR.wrong.length})</button>`:''}<button class="btn ghost" id="qnew">${t('Yangi test')}</button><button class="btn ghost" data-go="play">${t('O‘yinlar')}</button></div>${QR.wrong.length?`<h3 style="font-size:20px;margin-top:26px;text-align:left">${t('Xatolar tahlili')}</h3><ul class="rv">${QR.wrong.map(q=>`<li><b>${esc(q.p)}</b><span class="ok">✓ ${esc(q.o.find(o=>o.ok).l)}</span><br><span class="note">${q.e==null?esc(q.x):esc(ED(EV[q.e]))}</span></li>`).join('')}</ul>`:''}</div>`;
 const re=$('#qre');if(re)re.onclick=()=>{const w=QR.wrong;QR={qs:[],retry:1};QR.qs=w.map(q=>({...q,o:shuffle(q.o)}));QR.i=0;QR.score=0;QR.wrong=[];quizAsk()};
 $('#qnew').onclick=quizSetup;
}

/* ---------- o'yinlar ---------- */
const GAMES=[['order','Xronologiya','Besh voqeani sodir bo‘lgan tartibda joylashtiring. Uch raund.','ball'],['map','Xaritada top','Voqea qayerda bo‘lgan? Xaritani bosing, masofa qancha yaqin bo‘lsa, ball shuncha ko‘p. Besh raund.','ball'],['quiz','Sana viktorinasi','Yil yoki hududni toping. Vaqt cheklangan, ketma-ket to‘g‘ri javoblar qo‘shimcha ball beradi.','ball'],['mem','Xotira','Voqea va uning yilini juftlab toping. Kamroq urinish yaxshiroq.','urinish']];
const getBest=()=>{try{return JSON.parse(LS.g('ta_best')||'{}')}catch(e){return{}}};
function playHome(){
 clearTimeout(gTimer);const b=getBest();$('#ga').hidden=true;$('#gl').hidden=false;
 $('#gl').innerHTML=GAMES.map((g,i)=>`<button class="gc" data-g="${g[0]}">${ico(i%2?'map':'tl')}<h3>${t(g[1])}</h3><p>${t(g[2])}</p><div class="bst">${b[g[0]]!=null?t('Rekord')+': '+b[g[0]]+' '+t(g[3]):t('Hali o‘ynalmagan')}</div></button>`).join('');
}
$('#gl').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)startGame(b.dataset.g)});
let gTimer=null;
function startGame(k){clearTimeout(gTimer);$('#gl').hidden=true;$('#ga').hidden=false;({order:gOrder,map:gMap,quiz:gQuiz,mem:gMem})[k]()}
const shell=(title,st)=>`<div class="gh"><div><button class="btn ghost" id="gback">← ${t('O‘yinlar')}</button></div><h3 style="font-size:24px">${t(title)}</h3><div class="st" id="gst">${st||''}</div></div><div id="gb"></div>`;
const bindBack=()=>{const b=$('#gback');if(b)b.onclick=()=>{clearTimeout(gTimer);playHome()}};
function endScreen(key,score,unit,low,replay){
 const best=getBest(),prev=best[key],isB=prev==null||(low?score<prev:score>prev);if(isB){best[key]=score;LS.s('ta_best',JSON.stringify(best))}
 $('#ga').innerHTML=`<div class="res"><h3 style="font-size:26px">${t('Natija')}</h3><div class="big">${score}</div><p>${unit}</p><p style="margin-top:8px;font-weight:700;color:var(--gold)">${isB?t('Yangi rekord!'):t('Rekord')+': '+prev}</p><div class="row"><button class="btn" id="again">${t('Qayta o‘ynash')}</button><button class="btn ghost" id="gback">${t('Boshqa o‘yin')}</button></div></div>`;
 $('#again').onclick=replay;bindBack();
}
function gOrder(){
 let round=0,score=0;const R=3;
 const pick=()=>{const out=[],yrs=new Set();for(const e of shuffle(EV)){if(!yrs.has(e.y)){yrs.add(e.y);out.push(e)}if(out.length===5)break}return out};
 function next(){
  round++;const set=pick(),sorted=set.slice().sort((a,b)=>a.y-b.y);let items=shuffle(set);if(items.every((e,i)=>e===sorted[i]))items.reverse();let checked=false;
  $('#ga').innerHTML=shell('Xronologiya',`${t('Raund')} <b>${round}/${R}</b> · ${t('Ball')} <b id="sc">${score}</b>`);bindBack();
  const draw=sw=>{$('#gb').innerHTML=`<p class="lead" style="margin:0 0 12px">${t('Eng qadimgisi tepada, eng yangisi pastda bo‘lsin.')}</p><ol class="ol">${items.map((e,i)=>`<li class="${checked?(sorted[i]===e?'ok':'bad'):''}${sw===i?' sw1':''}"><span class="n">${i+1}</span><span class="t">${esc(ET(e))}</span>${checked?`<b class="yr">${ys(e)}</b>`:`<span class="mv"><button data-u="${i}" aria-label="↑">↑</button><button data-d="${i}" aria-label="↓">↓</button></span>`}</li>`).join('')}</ol><div class="row"><button class="btn" id="chk">${checked?(round<R?t('Keyingi raund'):t('Yakunlash')):t('Tekshirish')}</button></div>`;
   $('#chk').onclick=()=>{if(!checked){checked=true;const ok=items.filter((e,i)=>sorted[i]===e).length;score+=ok*20;$('#sc').textContent=score;draw()}else if(round<R)next();else endScreen('order',score,t('ball'),false,()=>{round=0;score=0;next()})}};
  draw();
  $('#gb').onclick=e=>{if(checked)return;const u=e.target.closest('[data-u]'),d=e.target.closest('[data-d]');const i=u?+u.dataset.u:d?+d.dataset.d:-1;if(i<0)return;const j=u?i-1:i+1;if(j<0||j>=items.length)return;[items[i],items[j]]=[items[j],items[i]];draw(j);const f=$(`[data-${u?'u':'d'}="${j}"]`);if(f)f.focus()};
 }
 next();
}
function gMap(){
 let round=0,score=0,tot=0;const R=5,set=shuffle(EV).slice(0,R);
 function next(){
  const e=set[round];round++;let done=false;
  $('#ga').innerHTML=shell('Xaritada top',`${t('Raund')} <b>${round}/${R}</b> · ${t('Ball')} <b>${score}</b>`);bindBack();
  $('#gb').innerHTML=`<p class="prompt">${esc(ET(e))} <span class="yr">${fy(e)}</span></p><p class="note" style="margin:0 0 10px">${t('Xaritada joyni bosing.')}</p><svg class="map" id="gm" viewBox="0 0 1000 394.44"><rect class="sea" width="1000" height="394.44"/><g>${ctyHTML()}</g><g id="gp"></g></svg><div class="fb" id="gf"></div>`;
  const gm=$('#gm');
  gm.onclick=ev=>{
   if(done)return;const pt=gm.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(gm.getScreenCTM().inverse());
   const lo=p.x/W*360-180,la=84-p.y/H*142,d=Math.round(hav(la,lo,e.la,e.lo)),pts=Math.round(1000*Math.exp(-d/1800));done=true;score+=pts;tot+=d;
   const sc=1000/gm.getBoundingClientRect().width;
   $('#gp').innerHTML=`<line class="draw" pathLength="1" x1="${p.x}" y1="${p.y}" x2="${px(e.lo)}" y2="${py(e.la)}"/><circle class="pin" cx="${p.x}" cy="${p.y}" r="${5*sc}" fill="var(--gold)" stroke="var(--surf)" stroke-width="2"/><circle class="pin" cx="${px(e.lo)}" cy="${py(e.la)}" r="${6*sc}" fill="var(--acc)" stroke="var(--surf)" stroke-width="2" style="animation-delay:.5s"/>`;
   $('#gst').innerHTML=`${t('Raund')} <b>${round}/${R}</b> · ${t('Ball')} <b>${score}</b>`;
   $('#gf').innerHTML=`<p>${t('<b>{0} km</b> xato · <b>+{1}</b> ball',d,pts)}</p><p class="note">${esc(ED(e))}</p><div class="row"><button class="btn" id="nx">${round<R?t('Keyingi'):t('Yakunlash')}</button></div>`;
   $('#nx').onclick=()=>round<R?next():endScreen('map',score,t('ball (o‘rtacha xato {0} km)',Math.round(tot/R)),false,()=>{round=0;score=0;tot=0;set.splice(0,R,...shuffle(EV).slice(0,R));next()});$('#nx').focus();
  };
 }
 next();
}
function gQuiz(){
 let q=0,score=0,streak=0;const N=10,pool=shuffle(EV);
 function make(e){
  if(!e.ap&&Math.random()<.6){const sp=e.y<-500?260:e.y<500?120:e.y<1500?60:25,s=new Set([e.y]);while(s.size<4){const d=(1+rnd(4))*Math.max(5,Math.round(sp*(.3+Math.random())))*(Math.random()<.5?-1:1),v=e.y+d;if(v!==e.y&&v<=2027&&v!==0)s.add(v)}return{p:t('Qaysi yilda: {0}?',ET(e)),o:shuffle([...s]).map(v=>({l:yl(v),ok:v===e.y}))}}
  const rs=shuffle(Object.keys(D.reg).filter(r=>r!==e.r)).slice(0,3).concat(e.r);return{p:t('Qaysi hududda sodir bo‘lgan: {0}?',ET(e)),o:shuffle(rs).map(r=>({l:RG(r),ok:r===e.r}))}
 }
 function next(){
  if(q>=N){endScreen('quiz',score,t('ball'),false,()=>{q=0;score=0;streak=0;pool.splice(0,pool.length,...shuffle(EV));next()});return}
  const e=pool[q],Q=make(e);q++;let ans=false;
  const st=()=>`${t('Savol')} <b>${q}/${N}</b> · ${t('Ball')} <b>${score}</b> · ${t('Seriya')} <b>×${streak}</b>`;
  $('#ga').innerHTML=shell('Sana viktorinasi',st());bindBack();
  $('#gb').innerHTML=`<div class="tbar"><i id="tb"></i></div><p class="prompt">${esc(Q.p)}</p><div class="opts">${Q.o.map((o,i)=>`<button data-o="${i}">${esc(o.l)}</button>`).join('')}</div><div class="fb" id="gf"></div>`;
  const t0=performance.now(),tb=$('#tb');tb.getBoundingClientRect();tb.style.width='0%';
  const fin=i=>{if(ans)return;ans=true;clearTimeout(gTimer);const ok=i>=0&&Q.o[i].ok,left=Math.max(0,15-(performance.now()-t0)/1000);
   $$('.opts button').forEach((b,j)=>{b.disabled=true;if(Q.o[j].ok)b.classList.add('ok');else if(j===i)b.classList.add('bad')});
   tb.style.transition='none';let h='';
   if(ok){streak++;const pts=100+Math.round(left/15*50)+(streak-1)*10;score+=pts;h=`<p><b>${t('To‘g‘ri!')}</b> +${pts} ${t('ball')}</p>`}else{streak=0;h=`<p><b>${i<0?t('Vaqt tugadi.'):t('Noto‘g‘ri.')}</b></p>`}
   $('#gf').innerHTML=h+`<p class="note">${esc(ED(e))}</p><div class="row"><button class="btn" id="nx">${q<N?t('Keyingi'):t('Yakunlash')}</button></div>`;
   $('#gst').innerHTML=st();$('#nx').onclick=next;$('#nx').focus()};
  $('#gb').querySelector('.opts').onclick=ev=>{const b=ev.target.closest('[data-o]');if(b)fin(+b.dataset.o)};
  gTimer=setTimeout(()=>fin(-1),15000);
 }
 next();
}
function gMem(){
 const set=shuffle(EV.filter(e=>!e.ap)).slice(0,6);
 const cards=shuffle(set.flatMap(e=>[{id:e.i,k:'t',x:ET(e)},{id:e.i,k:'y',x:ys(e)}]));
 let open=[],moves=0,found=0,lock=false;
 $('#ga').innerHTML=shell('Xotira',`${t('Urinish')} <b id="mv">0</b> · ${t('Topildi')} <b id="fd">0/6</b>`);bindBack();
 $('#gb').innerHTML=`<div class="mem">${cards.map((c,i)=>`<button class="mc" data-c="${i}" aria-label="${i+1}"><span class="f"><span class="fr">?</span><span class="bk">${esc(c.x)}</span></span></button>`).join('')}</div>`;
 $('#gb').onclick=e=>{const b=e.target.closest('.mc');if(!b||lock||b.classList.contains('on'))return;b.classList.add('on');open.push(b);
  if(open.length===2){moves++;$('#mv').textContent=moves;const[a,c]=open.map(x=>cards[+x.dataset.c]);
   if(a.id===c.id&&a.k!==c.k){open.forEach(x=>x.classList.add('ok'));open=[];found++;$('#fd').textContent=found+'/6';if(found===6)setTimeout(()=>endScreen('mem',moves,t('urinish'),true,gMem),900)}
   else{lock=true;setTimeout(()=>{open.forEach(x=>x.classList.remove('on'));open=[];lock=false},900)}}};
}

/* ---------- Imtihon ---------- */
const ST=D.st;
const SD={f:'all',q:'',open:null,cards:null};
const doneG=()=>{try{return JSON.parse(LS.g('ta_done')||'{}')}catch(e){return{}}};
const doneS=(id,v)=>{const d=doneG();v?d[id]=1:delete d[id];LS.s('ta_done',JSON.stringify(d))};
const wkS=s=>`https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(s.replace(/_/g,' '))}`;
const stars=m=>'★'.repeat(m)+'☆'.repeat(3-m);
const stBlk=b=>b==='w'?t('Jahon tarixi'):t('O‘zbekiston tarixi');
const stText=s=>(s.t+' '+s.s+' '+s.d.map(x=>x.join(' ')).join(' ')+' '+s.k.map(x=>x.join(' ')).join(' ')+' '+s.p.map(x=>x.join(' ')).join(' ')+' '+s.q.map(x=>x.join(' ')).join(' ')).toLowerCase();
function studyRender(){
 const box=$('#sa');
 if(SD.cards){cardsRender();return}
 if(SD.open){detailRender();return}
 const dn=doneG(),nd=ST.filter(s=>dn[s.id]).length;
 box.innerHTML=`${LANG!=='uz'?`<p class="note" style="margin:0 0 12px">${t('Bu bo‘limdagi matnlar o‘zbek tilida.')}</p>`:''}<div class="card" style="max-width:820px"><div class="qh"><span>${t('O‘zlashtirildi')}: ${nd} / ${ST.length}</span><button class="btn" id="scd">${t('Atamalar kartochkalari')}</button></div><div class="pg" style="margin-top:10px"><i style="width:${nd/ST.length*100}%"></i></div></div><div style="margin-top:16px"><input class="field" id="sq" placeholder="${t('Mavzu, sana, atama yoki shaxs bo‘yicha qidiring…')}" value="${esc(SD.q)}" aria-label="${t('Qidiruv')}"></div><div class="chips" id="sf">${[['all','Hammasi'],['w','Jahon tarixi'],['u','O‘zbekiston tarixi'],['todo','Takrorlash kerak']].map(f=>`<button class="chip" data-f="${f[0]}" aria-pressed="${SD.f===f[0]}">${t(f[1])}</button>`).join('')}</div><p class="note" id="sc"></p><div class="grid" id="sg"></div>
 <div class="card" style="margin-top:26px;max-width:820px"><h3 style="font-size:20px">${t('Rasmiy va ishonchli manbalar')}</h3><ul class="reslist">${D.res.map(r=>`<li><a target="_blank" rel="noopener" href="${r[1]}">${esc(r[0])}</a></li>`).join('')}</ul><p class="note">${t('Mavzular va muhimlik darajasi (★) muallif bahosi; rasmiy dastur va imtihon talablari uchun DTM sahifasini ko‘ring.')} ${t('Matnlar original shaklda umumlashtirilgan; sana va faktlar Wikipedia hamda o‘quv adabiyotlaridagi umumiy ma’lumotlarga mos, lekin har bir satr alohida tekshirilmagan — muhim sanalarni darslik bilan solishtiring.')}</p></div>`;
 $('#sq').oninput=e=>{SD.q=e.target.value.trim().toLowerCase();studyGrid()};
 $('#sf').onclick=e=>{const b=e.target.closest('[data-f]');if(b){SD.f=b.dataset.f;$$('#sf .chip').forEach(c=>c.setAttribute('aria-pressed',c===b));studyGrid()}};
 $('#scd').onclick=()=>{SD.cards={i:0,list:shuffle(ST.flatMap(s=>s.k.map(k=>({k:k[0],d:k[1],t:s.t}))))};studyRender()};
 $('#sg').onclick=e=>{const b=e.target.closest('[data-st]');if(b){SD.open=b.dataset.st;studyRender();scrollTo({top:0})}};
 studyGrid();
}
function studyGrid(){
 const dn=doneG(),q=SD.q;
 const l=ST.filter(s=>(SD.f==='all'||(SD.f==='todo'?!dn[s.id]:s.b===SD.f))&&(!q||stText(s).includes(q)));
 $('#sc').textContent=t('{0} ta mavzu',l.length);
 $('#sg').innerHTML=l.map((s,i)=>`<button class="ev" data-st="${s.id}" style="animation-delay:${Math.min(i,12)*30}ms"><span class="yr stars" title="${t('Imtihonda muhimligi')}">${stars(s.m)}</span><h3>${esc(s.t)}</h3><p>${stBlk(s.b)}${dn[s.id]?' · ✓ '+t('O‘zlashtirilgan'):''}</p></button>`).join('')||`<p class="note">${t('Hech narsa topilmadi.')}</p>`;
}
function detailRender(){
 const i=ST.findIndex(s=>s.id===SD.open),s=ST[i],dn=doneG();
 $('#sa').innerHTML=`<div class="sd"><button class="btn ghost" id="sbk">← ${t('Mavzular')}</button><h2 class="h2" style="margin-top:16px">${esc(s.t)}</h2><div class="tags"><span>${stBlk(s.b)}</span><span class="stars">${stars(s.m)}</span></div>
 <h3>${t('Qisqa mazmun')}</h3><p>${esc(s.s)}</p>
 <h3>${t('Muhim sanalar')}</h3><table class="dt">${s.d.map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join('')}</table>
 <h3>${t('Asosiy atamalar')}</h3><div class="tg2">${s.k.map(x=>`<div><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join('')}</div>
 <h3>${t('Shaxslar')}</h3><div class="tg2">${s.p.map(x=>`<div><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join('')}</div>
 <h3>${t('Savol-javob')}</h3>${s.q.map(x=>`<details><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join('')}
 <h3>${t('Qo‘shimcha o‘qish')}</h3><ul class="reslist">${s.w.map(w=>`<li><a target="_blank" rel="noopener" href="${wkS(w)}">Wikipedia: ${esc(w.replace(/_/g,' '))}</a></li>`).join('')}</ul>
 <div class="row"><button class="btn" id="sdn">${dn[s.id]?'✓ '+t('O‘zlashtirilgan'):t('O‘zlashtirdim')}</button><button class="btn ghost" data-go="quiz">${t('Testga o‘tish')}</button></div>
 <div class="row"><button class="btn ghost" id="spv" ${i?'':'disabled'}>← ${t('Oldingi')}</button><button class="btn ghost" id="snx" ${i<ST.length-1?'':'disabled'}>${t('Keyingi')} →</button></div></div>`;
 $('#sbk').onclick=()=>{SD.open=null;studyRender()};
 $('#sdn').onclick=()=>{doneS(s.id,!doneG()[s.id]);detailRender()};
 $('#spv').onclick=()=>{SD.open=ST[i-1].id;detailRender();scrollTo({top:0})};
 $('#snx').onclick=()=>{SD.open=ST[i+1].id;detailRender();scrollTo({top:0})};
}
function cardsRender(){
 const C=SD.cards,c=C.list[C.i];
 $('#sa').innerHTML=`<div class="sd"><button class="btn ghost" id="sbk">← ${t('Mavzular')}</button><div class="qh" style="margin-top:14px"><span>${C.i+1} / ${C.list.length}</span><span>${esc(c.t)}</span></div><div class="fcw"><button class="fc" id="fcb" aria-label="${t('Atamani tushuntirish uchun bosing')}"><span class="f"><span class="fr">${esc(c.k)}</span><span class="bk"><span>${esc(c.d)}<small>${esc(c.t)}</small></span></span></span></button></div><p class="note">${t('Atamani tushuntirish uchun bosing')}</p><div class="row"><button class="btn ghost" id="cpv">← ${t('Oldingi')}</button><button class="btn" id="cnx">${t('Keyingi')} →</button><button class="btn ghost" id="csh">${t('Aralashtirish')}</button></div></div>`;
 $('#sbk').onclick=()=>{SD.cards=null;studyRender()};
 $('#fcb').onclick=e=>e.currentTarget.classList.toggle('on');
 $('#cpv').onclick=()=>{C.i=(C.i-1+C.list.length)%C.list.length;cardsRender()};
 $('#cnx').onclick=()=>{C.i=(C.i+1)%C.list.length;cardsRender()};
 $('#csh').onclick=()=>{C.list=shuffle(C.list);C.i=0;cardsRender()};
}

/*GUIDE*/
/* ---------- til almashtirish ---------- */
function setLang(l){
 LANG=l;LS.s('ta_lang',l);statics();
 closeDr();homeRender();if(view==='home')counters();
 applySnap(cur);stopPlay();
 tlRender();eraRender();encSync();
 if(view==='play')playHome();if(view==='quiz')quizSetup();if(view==='study')studyRender();if(view==='guide')guideRender();
 introText();
}
$$('.lang').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)setLang(b.dataset.l)}));

/* ---------- kirish animatsiyasi ---------- */
const intro=$('#intro');let iRaf=0,iTimers=[],iLines=0,iStart=0;
const ILINES=['Hech kim bilmaydi: har bir xarita ostida nimalar yashiringan.','Besh ming yil. Yuzlab imperiyalar. Son-sanoqsiz hikoyalar.','Har bir hikoyaning o‘z joyi bor.'];
function introText(){const el=$('#itxt');if(el)el.innerHTML=iLines?`<span>${esc(t(ILINES[iLines-1]))}</span>`:''}
function introClose(){
 if(!intro||intro.dataset.c)return;intro.dataset.c=1;SS.s('ta_intro','1');cancelAnimationFrame(iRaf);iTimers.forEach(clearTimeout);
 intro.classList.add('out');setTimeout(()=>{intro.style.display='none'},RM?20:950);
 homeRender();counters();window.ethnosLogo&&window.ethnosLogo();
}
function introRun(){
 intro.style.display='';intro.classList.remove('out');delete intro.dataset.c;iLines=0;$('#itxt').innerHTML='';$('#igo').classList.remove('on');$('#igo').tabIndex=-1;
 const cv=$('#ic'),cx=cv.getContext('2d'),land=D.land;let w=0,h=0,dpr=1;
 const size=()=>{dpr=Math.min(2,devicePixelRatio||1);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr};size();addEventListener('resize',size);
 const ev=EV.slice().sort((a,b)=>a.y-b.y),Y0=-3000,Y1=2027,DUR=RM?1:9500;iStart=performance.now();
 const lines=[1200,4400,7400];
 lines.forEach((ms,i)=>iTimers.push(setTimeout(()=>{iLines=i+1;introText()},RM?0:ms)));
 iTimers.push(setTimeout(()=>{$('#igo').classList.add('on');$('#igo').tabIndex=0},RM?0:9800));
 const tilt=.38;
 function frame(now){
  const el=now-iStart,p=Math.min(1,el/DUR),e=1-Math.pow(1-p,2.2),year=Y0+(Y1-Y0)*(RM?1:e);
  $('#iyear').textContent=yl(p>=.985?2027:Math.round(year/5)*5);
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
  const R=Math.min(w*.38,h*.26,280),X=w/2,Y=h*.47,rot=(RM?2.2:el*.00028)+1.2;
  const gr=cx.createRadialGradient(X,Y,R*.6,X,Y,R*1.5);gr.addColorStop(0,'rgba(76,194,204,.16)');gr.addColorStop(1,'rgba(76,194,204,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(X,Y,R*1.5,0,7);cx.fill();
  cx.strokeStyle='rgba(76,194,204,.25)';cx.lineWidth=1;cx.beginPath();cx.arc(X,Y,R,0,7);cx.stroke();
  const st=Math.sin(tilt),ct=Math.cos(tilt);
  const proj=(lo,la)=>{const l=lo*Math.PI/180+rot,f=la*Math.PI/180,x=Math.cos(f)*Math.sin(l),yy=Math.cos(tilt)*Math.sin(f)-st*Math.cos(f)*Math.cos(l),z=st*Math.sin(f)+ct*Math.cos(f)*Math.cos(l);return[X+R*x,Y-R*yy,z]};
  for(let i=0;i<land.length;i+=2){const q=proj(land[i],land[i+1]);if(q[2]<0)continue;cx.fillStyle=`rgba(120,214,222,${.18+q[2]*.6})`;cx.fillRect(q[0]-1,q[1]-1,2,2)}
  ev.forEach((x,i)=>{if(x.y>year)return;const q=proj(x.lo,x.la);if(q[2]<.05)return;const born=Math.max(0,(RM?9e3:(el-DUR*(1-Math.pow(1-(x.y-Y0)/(Y1-Y0),1/2.2)))))/1000;const a=Math.min(1,born*2);cx.fillStyle=`rgba(240,180,70,${a})`;cx.beginPath();cx.arc(q[0],q[1],3,0,7);cx.fill();if(!RM&&born<2.4){cx.strokeStyle=`rgba(240,180,70,${(1-born/2.4)*.8})`;cx.beginPath();cx.arc(q[0],q[1],3+born*14,0,7);cx.stroke()}});
  /* orbit */
  cx.strokeStyle='rgba(76,194,204,.12)';cx.beginPath();cx.ellipse(X,Y,R*1.28,R*.34,-.35,0,7);cx.stroke();
  const ang=el*.0006,ox=X+Math.cos(ang)*R*1.28*Math.cos(-.35)-Math.sin(ang)*R*.34*Math.sin(-.35),oy=Y+Math.cos(ang)*R*1.28*Math.sin(-.35)+Math.sin(ang)*R*.34*Math.cos(-.35);
  cx.fillStyle='#4cc2cc';cx.beginPath();cx.arc(ox,oy,3.5,0,7);cx.fill();
  if(!RM&&!intro.dataset.c)iRaf=requestAnimationFrame(frame)
 }
 if(RM){frame(iStart+1);$('#iyear').textContent=yl(2027)}else iRaf=requestAnimationFrame(frame);
}
$('#igo').onclick=introClose;$('#iskip').onclick=introClose;
addEventListener('keydown',e=>{if(e.key==='Escape'&&intro&&!intro.dataset.c)introClose()});
$('#replay').onclick=()=>{go('home');introRun()};

/* ---------- boshlash ---------- */
statics();applySnap(0);eraRender();
go('home');homeRender();
if(SS.g('ta_intro')){intro.style.display='none';intro.dataset.c=1;counters()}else introRun();
})();

/* ---------- Logo: hover/tap = 360° aylanish, bosilsa markazga chiqib aylanadi ---------- */
(function(){
 const lg=document.querySelector('.brand .logo');if(!lg)return;
 let busy=false;
 const spin=()=>{lg.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:800,easing:'cubic-bezier(.3,.7,.2,1)'})};
 lg.addEventListener('mouseenter',spin);
 const play=(enter)=>{
  if(busy)return;busy=true;
  const r=lg.getBoundingClientRect(),c=lg.cloneNode(true);
  const S=Math.min(innerWidth,innerHeight)*.42,sc=S/r.width;
  Object.assign(c.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',zIndex:9999,color:'var(--acc)',transformOrigin:'50% 50%',pointerEvents:'none',filter:'drop-shadow(0 12px 28px rgba(0,0,0,.28))'});
  const bd=document.createElement('div');
  Object.assign(bd.style,{position:'fixed',inset:0,zIndex:9998,background:'rgba(8,20,26,.55)',backdropFilter:'blur(3px)',opacity:0});
  if(enter&&!matchMedia('(prefers-reduced-motion:reduce)').matches){c.style.color='#bdf1f6';
   bd.style.backdropFilter='none';bd.style.background='radial-gradient(circle at 50% 50%,rgba(11,107,116,.9),rgba(5,16,22,.99) 72%)';
   const cx=innerWidth/2,cy=innerHeight/2,R=Math.min(innerWidth,innerHeight)*.42;
   let h='<svg width="100%" height="100%" style="position:absolute;inset:0" viewBox="0 0 '+innerWidth+' '+innerHeight+'" fill="none">';
   [1.0,1.35,1.75,2.2].forEach((k,i)=>{h+='<g style="transform-origin:'+cx+'px '+cy+'px;animation:lgr '+(7+i*3)+'s linear infinite '+(i%2?'reverse':'')+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+R*k+'" stroke="#7fd3dc" stroke-opacity="'+(.5-i*.1)+'" stroke-dasharray="'+(i%2?'2 12':'30 14')+'" stroke-width="1.4"/><circle cx="'+(cx+R*k)+'" cy="'+cy+'" r="'+(4-i*.5)+'" fill="'+(i%2?'#e9a23b':'#9fe6ee')+'"/></g>'});
   for(let i=0;i<5;i++)h+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R*.6+'" stroke="#9fe6ee" stroke-width="2" style="transform-origin:'+cx+'px '+cy+'px;animation:lgp 2.4s ease-out infinite '+(i*.48)+'s;opacity:0"/>';
   for(let i=0;i<26;i++){const x=Math.random()*innerWidth,y=Math.random()*innerHeight;h+='<circle cx="'+x+'" cy="'+y+'" r="'+(1+Math.random()*2)+'" fill="#fff" style="animation:lgs '+(1.2+Math.random()*1.6)+'s ease-in-out infinite '+(Math.random()*2)+'s;opacity:0"/>'}
   bd.innerHTML=h+'</svg>';
   if(!document.getElementById('lgk')){const st=document.createElement('style');st.id='lgk';st.textContent='@keyframes lgr{to{transform:rotate(360deg)}}@keyframes lgp{0%{transform:scale(.6);opacity:.7}100%{transform:scale(2.4);opacity:0}}@keyframes lgs{50%{opacity:1}}';document.head.append(st)}
  }
  document.body.append(bd,c);lg.style.visibility='hidden';
  const dx=innerWidth/2-(r.left+r.width/2),dy=innerHeight/2-(r.top+r.height/2);
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,D=reduce?900:enter?3400:2600;
  bd.animate(enter?[{opacity:0},{opacity:1,offset:.02},{opacity:1,offset:.86},{opacity:0}]:[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}],{duration:D,fill:'forwards'});
  const tr=`translate(${dx}px,${dy}px) scale(${sc})`;
  const A=c.animate(reduce?[{transform:'none'},{transform:`translate(${dx}px,${dy}px) scale(${sc})`,offset:.5},{transform:'none'}]:[
   {transform:'translate(0,0) scale(1) rotate(0)',offset:0},
   {transform:`translate(${dx}px,${dy}px) scale(${sc}) rotate(360deg)`,offset:.3,easing:'cubic-bezier(.2,.9,.3,1.2)'},
   {transform:`translate(${dx}px,${dy}px) scale(${sc}) rotateY(360deg) rotate(360deg)`,offset:.55},
   {transform:`translate(${dx}px,${dy}px) scale(${sc*1.12}) rotate(720deg)`,offset:.75},
   {transform:'translate(0,0) scale(1) rotate(1080deg)',offset:1}].filter((_,i)=>!enter||false).concat([]).length&&!enter?[
   {transform:'translate(0,0) scale(1) rotate(0)',offset:0},
   {transform:`${tr} rotate(360deg)`,offset:.3,easing:'cubic-bezier(.2,.9,.3,1.2)'},
   {transform:`${tr} rotateY(360deg) rotate(360deg)`,offset:.55},
   {transform:`${tr.replace(/scale\(([\d.]+)\)/,(m,v)=>'scale('+v*1.12+')')} rotate(720deg)`,offset:.75},
   {transform:'translate(0,0) scale(1) rotate(1080deg)',offset:1}]:[
   {transform:`${tr.replace(/scale\(([\d.]+)\)/,'scale(.1)')} rotate(-360deg)`,opacity:0,offset:0},
   {transform:`${tr} rotate(0)`,opacity:1,offset:.14,easing:'cubic-bezier(.2,.9,.3,1.25)'},
   {transform:`${tr} rotate(720deg)`,opacity:1,offset:.7,easing:'cubic-bezier(.4,.05,.3,1)'},
   {transform:'translate(0,0) scale(1) rotate(1080deg)',opacity:1,offset:1}],{duration:D,easing:'ease-in-out'});
  A.onfinish=()=>{c.remove();bd.remove();lg.style.visibility='';busy=false};
 };
 lg.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();play(false)});
 window.ethnosLogo=()=>play(true);
})();

/* ---------- Dekabr Mock (imtihon rejimi) ---------- */
(function(){
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];const LS=window.__LS||{g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const MKS=D.mk||[],root=document.querySelector('#mkx');if(!root||!MKS.length)return;
 const key=id=>'ta_mock_'+id;
 const LIM=90*60;const S={m:null,i:0,a:{},t0:0,tm:null,done:false,f:'all',cf:false};
 const norm=s=>String(s||'').toLowerCase().replace(/[‘’'`ʻ´]/g,'').replace(/[^a-z0-9а-яё ]/g,' ').replace(/\s+/g,' ').trim();
 const L='ABCDEF';
 const pOk=(p,v)=>{if(!p.a.length)return null;const x=norm(v);if(!x)return false;return p.a.some(k=>{k=norm(k);return x.includes(k)||(x.length>=4&&k.includes(x))})};
 const qScore=q=>{const r=S.a[q.n];
  if(q.t==='mc'){return[r===q.a?1:0,1,r==null]}
  let g=0,m=0,e=true;q.parts.forEach(p=>{const v=r&&r[p.l]||'';if(v)e=false;const o=pOk(p,v);if(o!==null){m++;if(o)g++}});return[g,m,e]};
 const typ=q=>q.t==='open'?'Ochiq savol':q.g3?'A–F variantlardan tanlash':'Test';
 const fmt=s=>{s=Math.floor(s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
 function home(){
  const rows=MKS.map(m=>{let last=null;try{last=JSON.parse(LS.g(key(m.id))||'null')}catch(e){}
   return `<article class="mk-card"><span class="mk-badge">Dekabrda tushgan</span><h4>${esc(m.t)}</h4><p>${esc(m.s)}</p><p>45 ta topshiriq · 90 daqiqa · 32 ta test, 3 ta moslashtirish (A–F) va 10 ta ochiq savol.</p>${last?`<span class="mk-last">Oxirgi natija: ${last.g} / ${last.m} ball (${last.p}%)</span>`:''}<div class="mk-act"><button class="btn" data-mk="start" data-id="${m.id}">${last?'Qayta topshirish':'Boshlash'}</button></div></article>`}).join('');
  root.innerHTML=`<div class="mk-h"><h3>Dekabr Mock imtihonlari</h3></div><p class="mk-sub">Dekabr oyida Milliy sertifikat imtihonida tushgan savollar asosida tuzilgan ikkita Mock. Har biri imtihon formatida: 45 ta topshiriq, vaqt 90 daqiqa. Javoblar faqat yakunlagandan keyin ko‘rsatiladi, so‘ng xatolar tahlili beriladi.</p><div class="mk-cards">${rows}</div>`;
 }
 function qHTML(q,review){
  const r=S.a[q.n];let h=`<div class="mk-qh"><span class="mk-n">${q.n}-savol</span><span class="mk-ty">${typ(q)}</span>${q.fl?'<span class="mk-fl">Ehtimoliy savol: imtihondagi savol to‘liq eslab qolinmagan, mavzudosh savol berilgan</span>':''}</div><p class="mk-p">${esc(q.p)}</p>`;
  if(q.im)h+=`<img class="mk-im" src="${q.im}" alt="Savol xaritasi" loading="lazy">`;
  if(q.tb)h+=`<div class="mk-tb"><table><thead><tr>${q.tb.h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${q.tb.r.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if(q.t==='mc'){
   h+=`<div class="mk-o${q.o.length>4?' g6':''}">${q.o.map((o,i)=>{let c='';if(review){if(i===q.a)c=' ok';else if(i===r)c=' bad'}else if(i===r)c=' sel';
    return `<button class="mk-op${c}" data-mk="opt" data-i="${i}" ${review?'disabled':''}><i>${L[i]}</i><span>${esc(o)}</span></button>`}).join('')}</div>`;
   if(review)h+=`<p class="mk-ans">${r==null?'<u>Javob berilmagan.</u> ':r===q.a?'':`<u>Sizning javobingiz: ${L[r]}.</u> `}To‘g‘ri javob: <b>${L[q.a]}) ${esc(q.o[q.a])}</b></p>`;
  }else{
   h+=`<div class="mk-in">${q.parts.map(p=>{const v=r&&r[p.l]||'';
    if(!review)return `<label>${p.l}) ${esc(p.q)}<input type="text" data-mk="in" data-l="${p.l}" value="${esc(v)}" autocomplete="off" placeholder="Javobingiz"></label>`;
    const o=pOk(p,v);return `<div><div style="font-size:14px">${p.l}) ${esc(p.q)}</div><p class="mk-ans">Javobingiz: ${v?(o===false?`<u>${esc(v)}</u>`:`<b>${esc(v)}</b>`):'<u>yozilmagan</u>'}<br>${p.a.length?`To‘g‘ri javob: <b>${esc(p.a[0])}</b>${p.a.length>1?` <span style="color:var(--mut)">(qabul: ${esc(p.a.slice(1,4).join(', '))})</span>`:''}`:'<span style="color:var(--mut)">Bu band uchun kalit aniqlanmadi (ballga kirmaydi).</span>'}</p></div>`}).join('')}</div>`;
  }
  if(review&&q.nt)h+=`<p class="mk-nt">ℹ ${esc(q.nt)}</p>`;
  return h;
 }
 function navHTML(){return `<div class="mk-nav">${S.m.qs.map((q,i)=>{const[g,m,e]=qScore(q);let c='';
   if(S.done)c=e?' sk':(m&&g===m?' ok':' no');else c=e?'':' on';
   return `<button class="${c.trim()}${i===S.i&&!S.done?' cur':''}" data-mk="go" data-i="${i}" aria-label="${q.n}-savol">${q.n}</button>`}).join('')}</div>`}
 function run(){
  const m=S.m,q=m.qs[S.i];
  const ans=m.qs.filter(x=>!qScore(x)[2]).length;
  root.innerHTML=`<div class="mk-box"><div class="mk-top"><b>${esc(m.t)}</b><span class="mk-time${Math.max(0,LIM-(Date.now()-S.t0)/1000)<300?' low':''}" id="mktm" title="Qolgan vaqt">⏱ ${fmt(Math.max(0,LIM-(Date.now()-S.t0)/1000))}</span><span class="sp"></span><span class="mk-ty">Javob berilgan: ${ans} / 45 · vaqt: 90 daqiqa</span><button class="btn ghost" data-mk="quit">Chiqish</button></div>${navHTML()}<div class="mk-q">${qHTML(q,false)}</div><div class="mk-act"><button class="btn ghost" data-mk="prev" ${S.i===0?'disabled':''}>← Oldingi</button><button class="btn ghost" data-mk="next" ${S.i===m.qs.length-1?'disabled':''}>Keyingi →</button><span class="sp"></span><button class="btn" data-mk="fin">${S.cf?`Aniq yakunlaysizmi? ${45-ans} ta javobsiz`:'Yakunlash va natijani ko‘rish'}</button></div></div>`;
 }
 function tick(){clearInterval(S.tm);S.tm=setInterval(()=>{if(S.done)return;const r=LIM-(Date.now()-S.t0)/1000;if(r<=0){finish();return}const e=$('#mktm');if(e){e.textContent='⏱ '+fmt(r);e.classList.toggle('low',r<300)}},1000)}
 function finish(){
  S.done=true;clearInterval(S.tm);S.el=Math.min(LIM,(Date.now()-S.t0)/1000);S.f='all';
  let g=0,m=0;S.m.qs.forEach(q=>{const[a,b]=qScore(q);g+=a;m+=b});
  S.res={g,m,p:Math.round(g/m*100),to:S.el>=LIM};LS.s(key(S.m.id),JSON.stringify(S.res));result();
 }
 function result(){
  const m=S.m,grp=[['Test (1–32)',q=>q.t==='mc'&&!q.g3],['Moslashtirish (33–35)',q=>q.g3],['Ochiq savollar (36–45)',q=>q.t==='open']];
  const gs=grp.map(([n,f])=>{let g=0,t=0;m.qs.filter(f).forEach(q=>{const[a,b]=qScore(q);g+=a;t+=b});return[n,g,t]});
  const un=m.qs.filter(q=>qScore(q)[2]).length;
  const items=m.qs.filter(q=>{const[g,mm,e]=qScore(q);return S.f==='all'||(S.f==='bad'&&!e&&g<mm)||(S.f==='sk'&&e)});
  root.innerHTML=`<div class="mk-box"><div class="mk-top"><b>${esc(m.t)} — natija</b><span class="sp"></span><button class="btn ghost" data-mk="quit">Mocklarga qaytish</button></div>
  <div class="mk-res"><div class="mk-st"><b>${S.res.g} / ${S.res.m}</b><span>to‘plangan ball (${S.res.p}%)</span></div><div class="mk-st"><b>${fmt(S.el)}</b><span>sarflangan vaqt (90 daqiqadan)${S.res.to?' · vaqt tugadi':''}</span></div><div class="mk-st"><b>${un}</b><span>javobsiz topshiriq</span></div></div>
  <h4 style="margin:6px 0">Xatolar tahlili</h4>${gs.map(([n,g,t])=>`<div style="margin-bottom:8px;font-size:14px"><b>${n}</b>: ${g} / ${t}<div class="mk-bar"><i style="width:${t?Math.round(g/t*100):0}%"></i></div></div>`).join('')}
  <div class="mk-warn">Rasmiy javoblar kaliti e’lon qilinmagan, shuning uchun kalit taxminiy: u tarix manbalari asosida tuzilgan. Ochiq savollarda javob yozilishi (imlo) turlicha bo‘lishi mumkin, shu sababli «To‘g‘ri javob» qatoriga ham qarang. Eslatma: «Ehtimoliy savol» deb belgilangan topshiriqlar imtihondan to‘liq eslab qolinmagan, ularning o‘rniga mavzusi yaqin savol berilgan.</div>
  <div class="chips tp" style="margin:6px 0 4px">${[['all','Hammasi'],['bad','Faqat xatolar'],['sk','Javobsiz']].map(([k,n])=>`<button class="chip" data-mk="flt" data-k="${k}" aria-pressed="${S.f===k}">${n}</button>`).join('')}</div>
  ${navHTML()}<div class="mk-rv">${items.map(q=>`<div class="mk-q" id="mkq${q.n}">${qHTML(q,true)}</div>`).join('')||'<p class="mk-sub">Bu bo‘limda savol yo‘q.</p>'}</div>
  <div class="mk-act"><button class="btn" data-mk="start" data-id="${m.id}">Qayta topshirish</button></div></div>`;
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-mk]');if(!b)return;const a=b.dataset.mk;
  if(a==='start'){S.m=MKS.find(x=>x.id===b.dataset.id);S.i=0;S.a={};S.done=false;S.cf=false;S.t0=Date.now();run();tick();root.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(a==='opt'){S.a[S.m.qs[S.i].n]=+b.dataset.i;S.cf=false;run()}
  else if(a==='go'){if(S.done){const el=$('#mkq'+S.m.qs[+b.dataset.i].n);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})}else{S.i=+b.dataset.i;S.cf=false;run()}}
  else if(a==='prev'){S.i--;S.cf=false;run()}
  else if(a==='next'){S.i++;S.cf=false;run()}
  else if(a==='fin'){const un=S.m.qs.filter(q=>qScore(q)[2]).length;if(un&&!S.cf){S.cf=true;run()}else finish()}
  else if(a==='flt'){S.f=b.dataset.k;result()}
  else if(a==='quit'){clearInterval(S.tm);S.m=null;home()}
 });
 root.addEventListener('input',e=>{const t=e.target;if(t.dataset.mk==='in'){const n=S.m.qs[S.i].n;(S.a[n]=S.a[n]||{})[t.dataset.l]=t.value}});
 home();
})();


/* ---------- Bo'lim ichidagi tablar ---------- */
(function(){
 const G=[[['map','Xarita'],['era','Davrlar'],['tl','Vaqt chiziqlari']],[['guide','Qo‘llanmalar'],['enc','Ensiklopediya']],[['quiz','Testlar'],['study','Imtihon'],['play','O‘yinlar']]];
 G.forEach(g=>{const html='<div class="gtabs" role="tablist">'+g.map(x=>`<button role="tab" data-go="${x[0]}">${x[1]}</button>`).join('')+'</div>';
  g.forEach(x=>{const s=document.getElementById('v-'+x[0]);if(!s)return;const d=document.createElement('div');d.innerHTML=html;const el=d.firstChild;el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.go===x[0]));s.insertBefore(el,s.firstChild)})});
})();
