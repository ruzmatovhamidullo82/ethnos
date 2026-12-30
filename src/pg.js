/* ---------- Qo‘llanmalar (sinflar bo‘yicha) ---------- */
const GSUBS={j:D.gd,u:D.gu};let GDS=D.gd;let GD=GDS[7],gTopics=[];
const GS={s:'j',g:7,page:'home',id:null,q:'',mapK:0,ci:0,play:0};
const gReadG=()=>{try{return JSON.parse(LS.g('ta_gread')||'{}')}catch(e){return{}}};
const gReadS=(id,v)=>{const d=gReadG();v?d[id]=1:delete d[id];LS.s('ta_gread',JSON.stringify(d))};
const gSetG=g=>{GD=GDS[g];GS.g=g;gTopics=GD.ch.flatMap((c,ci)=>c.topics.map(x=>Object.assign({ci},x)))};const gSetS=s=>{GS.s=s;GDS=GSUBS[s];gSetG(GDS[GS.g]?GS.g:+Object.keys(GDS)[0])};gSetG(7);
const gYear=s=>esc(s).replace(/(\d{3,4}(?:–\d{3,4})?)(-yil\w*)/g,'<span class="gy">$1$2</span>');
const gi=s=>gYear(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const gTxt=b=>b[0]==='u'?b[1].join(' '):b[0]==='tip'||b[0]==='h'?b[1]:b[0]==='kv'?b[2].map(r=>r.join(' ')).join(' '):'';
const GV={eu:[-12,35,40,60],eu2:[-8,28,50,58],eu3:[8,38,58,62],eu4:[-12,36,40,62],eu5:[-12,28,72,46],br:[-10,48,6,60],mid:[-8,10,75,46],asia:[55,5,150,56],ind:[60,5,95,36],kor:[120,30,135,45],jap:[128,30,146,42],am:[-125,-25,-60,32],eu6:[20,36,80,62],af:[-20,-12,52,36],wd:[-25,-35,150,58],ea:[118,28,146,46],na:[-100,10,-55,50],am2:[-125,-58,-30,52],ru:[20,40,150,68]};
const gNum=s=>s.trim().split(/\s+/).map(Number);
function gMap(m,k){
 const v=(m.v.startsWith('box:')?m.v.slice(4).split(',').map(Number):GV[m.v])||GV.eu,x0=px(v[0]),x1=px(v[2]),y0=py(v[3]),y1=py(v[1]),w=x1-x0,fs=1000/(innerWidth<700?40:62);
 const pts=(m.p||'').split(';').map(s=>s.trim()).filter(Boolean).map(s=>{const a=s.match(/^(.*?)\s+(-?[\d.]+)\s+(-?[\d.]+)$/);return a?{n:a[1],la:+a[2],lo:+a[3]}:null}).filter(Boolean);
 const rts=(m.r||'').split(';').map(s=>s.trim()).filter(Boolean).map(s=>{const i=s.indexOf(':');return{n:s.slice(0,i),c:s.slice(i+1).split('>').map(gNum)}});
 const land=D.c.map(c=>`<path d="${c[1]}"/>`).join('');
 const col=['--p1','--p7','--p5','--p2','--p9'];
 const rp=rts.map((r,i)=>{const d=r.c.map((c,j)=>(j?'L':'M')+px(c[1]).toFixed(1)+' '+py(c[0]).toFixed(1)).join(' ');const e=r.c[r.c.length-1];return{d,n:r.n,c:`var(${col[i%5]})`,e:[px(e[1]),py(e[0])],i}});
 const rsv=rp.map(r=>`<path class="gro" d="${r.d}" pathLength="1" style="stroke:${r.c};stroke-width:${(fs*.22).toFixed(2)};animation-delay:${(.3+r.i*1.1).toFixed(1)}s"/><path class="grl" d="${r.d}" style="stroke:${r.c};stroke-width:${(fs*.22).toFixed(2)}"/>${RM?'':`<circle class="grm" r="${(fs*.42).toFixed(2)}" style="fill:${r.c}"><animateMotion dur="${(5+r.i).toFixed(0)}s" begin="${(1.2+r.i).toFixed(1)}s" repeatCount="indefinite" path="${r.d}"/></circle>`}`).join('');
 const psv=pts.map((p,i)=>{const X=px(p.lo),Y=py(p.la),left=X>x1-w*.22;return`<g class="gpt" data-l="${left?1:0}" style="animation-delay:${(.15+i*.12).toFixed(2)}s" transform="translate(${X.toFixed(1)} ${Y.toFixed(1)})"><circle class="gpr" r="${(fs*.9).toFixed(2)}" style="animation-delay:${(i*.2%2).toFixed(1)}s"/><circle class="gpd" r="${(fs*.42).toFixed(2)}"/><text x="${left?-fs*.8:fs*.8}" y="${(fs*.35).toFixed(2)}" text-anchor="${left?'end':'start'}" style="font-size:${fs.toFixed(2)}px">${esc(p.n)}</text></g>`}).join('');
 const leg=rp.length?`<ul class="gleg">${rp.map(r=>`<li><i style="background:${r.c}"></i>${esc(r.n)}</li>`).join('')}</ul>`:'';
 return`<div class="gmw"><svg class="gm" viewBox="0 0 1000 394.4" data-rv="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)}" role="img" aria-label="${esc(t('Mavzu xaritasi'))}" key="${k}"><rect x="0" y="0" width="1000" height="394.4" class="sea"/><g class="gld">${land}</g>${rsv}${psv}</svg><div class="gtools"><button data-gz="1" aria-label="${esc(t('Yaqinlashtirish'))}">+</button><button data-gz="-1" aria-label="${esc(t('Uzoqlashtirish'))}">−</button><button data-gz="r" aria-label="${esc(t('Hudud'))}">◎</button><button data-gz="w" aria-label="${esc(t('Butun dunyo'))}">🌍</button></div><button class="btn ghost gre" data-gre aria-label="${esc(t('Xaritani qayta ijro etish'))}">↻ ${t('Qayta ijro')}</button></div>${leg}`;
}
const GWH=394.4;
function gFs(svg){const [x,y,w]=svg.getAttribute('viewBox').split(' ').map(Number),fs=w/(innerWidth<700?40:62);
 svg.querySelectorAll('.gpt').forEach(g=>{const l=g.dataset.l==='1';g.querySelector('.gpr').setAttribute('r',(fs*.9).toFixed(2));g.querySelector('.gpd').setAttribute('r',(fs*.42).toFixed(2));const tx=g.querySelector('text');tx.setAttribute('x',l?-fs*.8:fs*.8);tx.setAttribute('y',(fs*.35).toFixed(2));tx.style.fontSize=fs.toFixed(2)+'px'});
 svg.querySelectorAll('.gro,.grl').forEach(p=>p.style.strokeWidth=(fs*.22).toFixed(2));svg.querySelectorAll('.grm').forEach(c=>c.setAttribute('r',(fs*.42).toFixed(2)));
 svg.classList.toggle('zm',w<980)}
function gSet(svg,x,y,w){w=Math.max(30,Math.min(1000,w));const h=w*GWH/1000;x=Math.max(0,Math.min(1000-w,x));y=Math.max(0,Math.min(GWH-h,y));svg.setAttribute('viewBox',`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);gFs(svg)}
function gZoom(svg,f,cx,cy){const [x,y,w]=svg.getAttribute('viewBox').split(' ').map(Number),nw=Math.max(30,Math.min(1000,w/f)),k=nw/w;
 const fx=cx==null?.5:cx,fy=cy==null?.5:cy;gSet(svg,x+(w-nw)*fx,y+(w-nw)*GWH/1000*fy,nw)}
function gGo(svg,x,y,w){const [a,b,c]=svg.getAttribute('viewBox').split(' ').map(Number);if(RM){gSet(svg,x,y,w);return}let i=0;const n=22;clearInterval(svg._a);svg._a=setInterval(()=>{i++;const e=1-Math.pow(1-i/n,3);gSet(svg,a+(x-a)*e,b+(y-b)*e,c+(w-c)*e);if(i>=n)clearInterval(svg._a)},16)}
const gf=(n,s)=>`class="fa" style="animation-delay:${(n*.12).toFixed(2)}s"`;
const FIG={
 arch(){const wall='fill="var(--surf2)" stroke="var(--line)"',op=d=>`<path d="${d}" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>`;
  return`<svg viewBox="0 0 720 245" role="img" aria-label="${esc(t('Ravoq turlari'))}"><g ${gf(0)}><rect x="30" y="20" width="180" height="170" ${wall}/>${op('M59 190V95A61 61 0 0 1 181 95V190Z')}<text x="120" y="215" text-anchor="middle">Roman uslubi</text><text x="120" y="233" text-anchor="middle" class="sm">yarim doira ravoq (arka)</text></g>
  <g ${gf(2)}><rect x="270" y="20" width="180" height="170" ${wall}/>${op('M299 190V105Q299 55 360 28Q421 55 421 105V190Z')}<text x="360" y="215" text-anchor="middle">Gotika</text><text x="360" y="233" text-anchor="middle" class="sm">Ruan, Shartr</text></g>
  <g ${gf(4)}><rect x="510" y="115" width="180" height="75" ${wall}/><path d="M510 115A90 70 0 0 1 690 115Z" fill="var(--surf2)" stroke="var(--ink)" stroke-width="2.5"/><path d="M600 45V25M592 33h16" stroke="var(--gold)" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<path d="M${528+i*32} 190V150a8 8 0 0 1 16 0V190Z" fill="var(--bg)" stroke="var(--ink)"/>`).join('')}<text x="600" y="215" text-anchor="middle">Vizantiya</text><text x="600" y="233" text-anchor="middle" class="sm">Ayo Sofiya: gumbaz 31,5 m, 40 deraza</text></g></svg>`},
 caste(){const L=[['Brahmanlar','kohinlar, o‘qituvchilar, shifokorlar'],['Kshatriylar','harbiylar, amaldorlar, yirik yer egalari'],['Vayshilar','savdogarlar, chorvadorlar, dehqonlar'],['Shudralar','ko‘nchilar, to‘quvchilar, kulollar, musiqachilar']];
  return`<svg viewBox="0 0 560 270" role="img" aria-label="${esc(t('Hindiston kastalari'))}">${L.map((l,i)=>{const y=10+i*52,a=30+i*34,b=30+(i+1)*34,c=150;return`<g ${gf(i)}><polygon points="${c-a},${y} ${c+a},${y} ${c+b},${y+48} ${c-b},${y+48}" fill="var(--acc)" opacity="${(1-i*.18).toFixed(2)}"/><text x="${c}" y="${y+29}" text-anchor="middle" fill="var(--acc-ink)" class="b">${l[0]}</text><text x="${c+b+14}" y="${y+29}" class="sm">${l[1]}</text></g>`}).join('')}<g ${gf(5)}><rect x="20" y="222" width="260" height="38" rx="8" fill="none" stroke="var(--mut)" stroke-dasharray="5 4"/><text x="150" y="246" text-anchor="middle" class="b">Chandallar</text><text x="294" y="246" class="sm">chiqindilarni tozalovchilar («hazar qilinganlar»)</text></g></svg>`},
 orders(){const S=(x,f,c,s,n,d)=>`<g transform="translate(${x} 10)" ${gf(x/60)}><path d="M0 0H120V80Q120 140 60 170Q0 140 0 80Z" fill="${f}" stroke="var(--ink)" stroke-width="2.5"/><rect x="52" y="18" width="16" height="120" fill="${c}" ${s}/><rect x="22" y="50" width="76" height="16" fill="${c}" ${s}/><text x="60" y="195" text-anchor="middle" class="b">${n}</text><text x="60" y="213" text-anchor="middle" class="sm">${d}</text></g>`;
  return`<svg viewBox="0 0 540 225" role="img" aria-label="${esc(t('Ritsarlik ordenlari'))}">${S(30,'#b3362b','#fff','','Gospitalyer','qizil matoda oq but')}${S(210,'#fff','#b3362b','stroke="#b3362b"','Tampliyer','oq matoda qizil but')}${S(390,'#fff','#111','stroke="#111"','Tevton','oq matoda qora but')}</svg>`},
 liberal(){const B=(x,y,w,h,s,i)=>`<g ${gf(i)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--surf)" stroke="var(--line)"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" class="b">${s}</text></g>`;
  const L=['Grammatika','Dialektika','Ritorika'],R=['Arifmetika','Geometriya','Musiqa','Astronomiya'];
  return`<svg viewBox="0 0 640 250" role="img" aria-label="${esc(t('Yetti erkin san’at'))}"><text x="105" y="18" text-anchor="middle" class="sm up">Trivium</text><text x="535" y="18" text-anchor="middle" class="sm up">Kvadrium</text>${L.map((s,i)=>`<path d="M190 ${64+i*60}L262 125" stroke="var(--line)" stroke-width="2" fill="none"/>`).join('')}${R.map((s,i)=>`<path d="M450 ${50+i*50}L378 125" stroke="var(--line)" stroke-width="2" fill="none"/>`).join('')}${L.map((s,i)=>B(20,40+i*60,170,48,s,i)).join('')}${R.map((s,i)=>B(450,28+i*50,170,44,s,i+3)).join('')}<g ${gf(7)}><circle cx="320" cy="125" r="62" fill="var(--acc)"/><text x="320" y="120" text-anchor="middle" fill="var(--acc-ink)" class="b">Yetti erkin</text><text x="320" y="140" text-anchor="middle" fill="var(--acc-ink)" class="b">san’at</text></g></svg>`},
 ulus(){const U=[['Jo‘ji','Shimoliy Xorazm, Sibir, Dashti Qipchoq'],['Chig‘atoy','Yettisuv va Movarounnahr'],['O‘qtoy','taxt vorisi'],['Tului','']];
  return`<svg viewBox="0 0 640 240" role="img" aria-label="${esc(t('Mo‘g‘ul uluslari'))}"><g ${gf(0)}><rect x="210" y="8" width="220" height="48" rx="12" fill="var(--acc)"/><text x="320" y="28" text-anchor="middle" fill="var(--acc-ink)" class="b">Chingizxon</text><text x="320" y="46" text-anchor="middle" fill="var(--acc-ink)" class="sm" style="fill:var(--acc-ink)">1224-yil: uluslarga bo‘lib beradi</text></g>${U.map((u,i)=>{const x=10+i*158;return`<g ${gf(i+1)}><path d="M320 56V90H${x+65}V130" fill="none" stroke="var(--line)" stroke-width="2"/><rect x="${x}" y="130" width="130" height="86" rx="12" fill="var(--surf)" stroke="${i==2?'var(--gold)':'var(--line)'}" stroke-width="${i==2?3:1}"/><text x="${x+65}" y="156" text-anchor="middle" class="b">${u[0]}</text><foreignObject x="${x+6}" y="162" width="118" height="54"><div xmlns="http://www.w3.org/1999/xhtml" class="fo">${u[1]}</div></foreignObject></g>`}).join('')}</svg>`},
 estates(){const B=[['Ruhoniylar','katta huquqlar, soliq to‘lamagan'],['Mulkdor zodagonlar','imtiyozli tabaqa, soliq to‘lamagan'],['Uchinchi toifa','boy shaharliklar, dehqonlar, hunarmandlar — soliq to‘laganlar']];
  return`<svg viewBox="0 0 640 250" role="img" aria-label="${esc(t('General shtatlar'))}">${B.map((b,i)=>`<g ${gf(i)}><rect x="${20+i*205}" y="20" width="190" height="110" rx="14" fill="${i<2?'var(--surf)':'var(--acc)'}" stroke="var(--line)"/><text x="${115+i*205}" y="52" text-anchor="middle" class="b" ${i==2?'style="fill:var(--acc-ink)"':''}>${b[0]}</text><foreignObject x="${28+i*205}" y="62" width="174" height="66"><div xmlns="http://www.w3.org/1999/xhtml" class="fo" ${i==2?'style="color:var(--acc-ink)"':''}>${b[1]}</div></foreignObject></g>`).join('')}<g ${gf(4)}><path d="M20 150H400" stroke="var(--ink)" stroke-width="3"/><text x="210" y="178" text-anchor="middle" class="b">2 ovoz</text><path d="M430 150H620" stroke="var(--acc)" stroke-width="3"/><text x="525" y="178" text-anchor="middle" class="b">1 ovoz</text><text x="320" y="224" text-anchor="middle" class="sm">General shtatlar (1302): ovoz berish toifalar bo‘yicha — uchinchi toifa ko‘pincha yon berishga majbur bo‘lgan</text></g></svg>`},
 war(){const E=[[1337,'Urush boshlandi'],[1346,'Kresi'],[1356,'Puatye'],[1358,'Jakeriya'],[1360,'Sulh: 1/3 yer yo‘qoldi'],[1415,'Azenkur'],[1420,'Trua shartnomasi'],[1428,'Orlean qamali'],[1431,'Janna d’Ark yoqildi'],[1436,'Parij ozod'],[1453,'Bordo — urush tugadi']],X=y=>30+(y-1337)/116*640,H=[-34,38,-72,72,-34,38,-34,40,-72,40,-34];
  return`<svg viewBox="0 0 700 230" role="img" aria-label="${esc(t('Yuz yillik urush'))}"><path d="M30 115H670" stroke="var(--ink)" stroke-width="3"/>${E.map((e,i)=>{const x=X(e[0]),h=H[i];return`<g ${gf(i)}><path d="M${x} 115V${115+h}" stroke="var(--line)" stroke-width="1.5"/><circle cx="${x}" cy="115" r="6" fill="var(--gold)"/><text x="${x}" y="${115+h+(h<0?-8:16)}" text-anchor="middle" class="b" style="font-size:12px">${e[0]}</text><text x="${x}" y="${115+h+(h<0?-22:30)}" text-anchor="middle" class="sm">${e[1]}</text></g>`}).join('')}</svg>`},
 schism(){return`<svg viewBox="0 0 640 250" role="img" aria-label="${esc(t('Cherkovning bo‘linishi'))}"><g ${gf(0)}><rect x="200" y="8" width="240" height="46" rx="12" fill="var(--acc)"/><text x="320" y="28" text-anchor="middle" fill="var(--acc-ink)" class="b">Xristian cherkovi</text><text x="320" y="45" text-anchor="middle" class="sm" style="fill:var(--acc-ink)">395 — imperiya ikkiga bo‘lingan</text></g><g ${gf(2)}><path d="M320 54V90M320 90H150V120M320 90H490V120" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="262" y="76" width="116" height="26" rx="13" fill="var(--gold)"/><text x="320" y="94" text-anchor="middle" class="b" style="fill:#fff">1054-yil</text></g><g ${gf(4)}><rect x="30" y="120" width="240" height="116" rx="14" fill="var(--surf)" stroke="var(--line)"/><text x="150" y="146" text-anchor="middle" class="b">G‘arbiy — KATOLIK</text><text x="150" y="170" text-anchor="middle" class="sm">markaz: Rim · tili: lotincha</text><text x="150" y="190" text-anchor="middle" class="sm">barcha ruhoniylar — selibat</text><text x="150" y="212" text-anchor="middle" class="sm">«jahon»</text></g><g ${gf(5)}><rect x="370" y="120" width="240" height="116" rx="14" fill="var(--surf)" stroke="var(--line)"/><text x="490" y="146" text-anchor="middle" class="b">Sharqiy — PRAVOSLAV</text><text x="490" y="170" text-anchor="middle" class="sm">markaz: Konstantinopol · tili: yunoncha</text><text x="490" y="190" text-anchor="middle" class="sm">faqat rohiblar oila qurmagan</text><text x="490" y="212" text-anchor="middle" class="sm">«sof din», «chin e’tiqod»</text></g></svg>`}
};
/* sahifalar */
const gPageName=p=>({chrono:'Xronologik jadval',sync:'«Shu paytda kim hukmron edi?»',exam:'Imtihonda tushgan 17 savol',gaps:'Imtihonda so‘ralgan, qo‘llanmada yo‘q',pat:'Eng ko‘p takrorlanadigan savol qoliplari',fix:'Manbadagi tuzatishlar',terms:'Atamalar lug‘ati'})[p];
const gApxA=[['chrono','⏱'],['sync','⇄'],['exam','17'],['gaps','+'],['pat','?'],['fix','✎'],['terms','Aa']];
const gApxs=()=>gApxA.filter(a=>a[0]==='terms'?gTerms().length:(a[0]==='fix'?GD.fixes:a[0]==='chrono'?GD.chrono:GD[a[0]]||[]).length);
function gTerms(){const o=[];gTopics.forEach(x=>x.b.forEach(b=>{if(b[0]==='kv'&&b[3])b[2].forEach(r=>o.push([r[0],r[r.length-1],x.id,x.t]))}));return o}
function gToc(){
 const rd=gReadG();
 return`<div class="gtoc-in"><button class="gtl${GS.page==='home'?' on':''}" data-gp="home">⌂ ${t('Qo‘llanma bosh sahifasi')}</button>${GD.ch.map(c=>`<div class="gch"><b>${esc(c.n)} · ${esc(c.t)}</b>${c.topics.map(x=>`<button class="gtl${GS.page==='topic'&&GS.id===x.id?' on':''}" data-gt="${x.id}"><span class="gck${rd[x.id]?' d':''}"></span>${esc(x.t)}</button>`).join('')}</div>`).join('')}<div class="gch"><b>${t('ILOVA')}</b>${gApxs().map(a=>`<button class="gtl${GS.page===a[0]?' on':''}" data-gp="${a[0]}"><span class="gic">${a[1]}</span>${esc(gPageName(a[0]))}</button>`).join('')}</div></div>`}
function gCover(){
 const rd=gReadG(),n=gTopics.length,dn=gTopics.filter(x=>rd[x.id]).length,pc=Math.round(dn/n*100);
 const nr=gTopics.reduce((s,x)=>s+x.b.filter(b=>b[0]==='kv').reduce((a,b)=>a+b[2].length,0),0);
 const yrs=GD.chrono.length;
 const cent=GD.cent;
 return`<div class="gcov"><div class="gbk"><div class="gbk-in"><span class="eyebrow" style="color:#9fe0e6">${GD.g}-${t('sinf')}</span><h3>${t(GD.t.split(' · ')[0])}</h3><p>${esc(GD.t.split(' · ')[1])}<br>${GD.cent[0]}–${GD.cent[GD.cent.length-1]} ${t('asr')}</p><div class="gcent">${cent.map((c,i)=>`<i style="animation-delay:${i*.12}s">${c}</i>`).join('')}</div></div></div>
 <div class="gcov-r"><h2 class="h2" style="margin:0">${t('Imtihonbop qisqartirilgan qo‘llanma')}</h2><p class="lead" style="margin:8px 0 14px">${t(GD.lead)}</p>
 <div class="gst"><div><b>${GD.ch.length}</b><span>${t('bob')}</span></div><div><b>${n}</b><span>${t('mavzu')}</span></div><div><b>${nr}</b><span>${t('jadval qatori')}</span></div><div><b>${yrs}</b><span>${t('sana')}</span></div>${GD.exam.length?`<div><b>${GD.exam.length}</b><span>${t('imtihon savoli')}</span></div>`:''}</div>
 <div class="qh" style="margin-top:14px"><span>${t('O‘qilgan mavzular')}: ${dn} / ${n}</span><span>${pc}%</span></div><div class="pg"><i style="width:${pc}%"></i></div>
 <div class="row" style="margin-top:14px"><button class="btn" data-gt="${(gTopics.find(x=>!rd[x.id])||gTopics[0]).id}">${dn?t('Davom etish'):t('Boshlash')}</button>${GD.chrono.length?`<button class="btn ghost" data-gp="chrono">${t('Xronologik jadval')}</button>`:''}${GD.exam.length?`<button class="btn ghost" data-gp="exam">${t('Imtihon savollari')}</button>`:''}</div></div></div>`}
function gHome(){
 const rd=gReadG();
 return gCover()+GD.ch.map((c,ci)=>`<section class="gcs"><h3 class="gh3"><span class="gchn p${[7,5,2][ci]}">${esc(c.n)}</span>${esc(c.t)}</h3><p class="note">${esc(c.s)}</p><div class="gcards">${c.topics.map((x,i)=>`<button class="gcd" data-gt="${x.id}" style="animation-delay:${i*50}ms"><span class="gq">${esc(x.q||'')}</span><b>${esc(x.t)}</b>${rd[x.id]?'<em>✓</em>':''}</button>`).join('')}</div></section>`).join('')+`<section class="gcs"><h3 class="gh3"><span class="gchn p1">${t('ILOVA')}</span>${t('Xronologiya, bo‘shliqlar va savol qoliplari')}</h3><div class="gcards">${gApxs().map(a=>`<button class="gcd" data-gp="${a[0]}"><span class="gq">${a[1]}</span><b>${esc(gPageName(a[0]))}</b></button>`).join('')}</div></section><p class="note" style="margin-top:22px">${t('Materiallar ishonchli manbalar asosida tayyorlangan. Tahlil 2025–2026-yillardagi imtihonlar savollariga tayanadi.')}</p>`}
function gTopic(x){
 const rd=gReadG(),ix=gTopics.indexOf(x),pv=gTopics[ix-1],nx=gTopics[ix+1],c=GD.ch[x.ci];
 return`<article class="gt"><header class="gth p${[7,5,2][x.ci]}"><span class="eyebrow">${esc(c.n)} · ${esc(c.t)}</span><h2 class="h2" style="margin:4px 0 8px">${esc(x.t)}</h2>${!x.q||!x.q.length?'':/^\d+-mavzu$/.test(x.q)?`<span class="gq">${esc(x.q)}</span>`:`<span class="gq">${t('Savol turi')}: ${esc(x.q)}</span>`}</header>
 ${gMap(x.m,++GS.mapK)}
 ${x.b.map((b,i)=>gBlock(b,i)).join('')}
 <div class="gft"><button class="btn${rd[x.id]?' ghost':''}" id="gdone" aria-pressed="${!!rd[x.id]}">${rd[x.id]?'✓ '+t('O‘qilgan'):t('O‘qidim')}</button><div class="row">${pv?`<button class="btn ghost" data-gt="${pv.id}">← ${esc(pv.t.slice(0,34))}${pv.t.length>34?'…':''}</button>`:''}${nx?`<button class="btn ghost" data-gt="${nx.id}">${esc(nx.t.slice(0,34))}${nx.t.length>34?'…':''} →</button>`:GD.chrono.length?`<button class="btn ghost" data-gp="chrono">${t('Xronologik jadval')} →</button>`:''}</div></div></article>`}
function gBlock(b,i){
 const k=b[0],st=`style="--i:${i}"`;
 if(k==='u')return`<ul class="gu gb" ${st}>${b[1].map(x=>`<li>${gi(x)}</li>`).join('')}</ul>`;
 if(k==='h')return`<h3 class="gb gsh" ${st}>${esc(b[1])}</h3>`;
 if(k==='note')return`<aside class="gnote gb" ${st}><b>${t('Izoh')}</b> ${gi(b[1])}</aside>`;
 if(k==='tip')return`<div class="gtip gb" ${st}><b>${t('Imtihon javobi')}</b><p>${gi(b[1])}</p></div>`;
 if(k==='fig')return`<figure class="gfig gb" ${st}>${FIG[b[1]]()}</figure>`;
 const hd=b[1],rows=b[2],head=hd.some(x=>x)?`<thead><tr>${hd.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead>`:'',many=hd.length>2;
 return`<div class="gtw gb" ${st}><table class="gtb">${head}<tbody>${rows.map(r=>`<tr>${r.map((cc,j)=>j?`<td${many&&String(hd[j]||'').trim()?` data-l="${esc(hd[j])}"`:''}>${gi(cc)}</td>`:`<th scope="row">${esc(cc)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`}
const gyNum=s=>parseInt(s,10);
const gRng=()=>{const y=GD.chrono.map(c=>gyNum(c[0]));return[Math.min(...y),Math.max(...y)+ (Math.max(...y)>1000?5:0)]};
function gChrono(){
 const C=GD.chrono,[a,b]=gRng(),pos=i=>((gyNum(C[i][0])-a)/(b-a)*100).toFixed(2);
 const cur=GS.ci,stp=(b-a)>400?100:25,tk=[];for(let y=Math.ceil(a/stp)*stp;y<=b;y+=stp)tk.push(y);const ticks=tk.map(y=>`<span style="left:${((y-a)/(b-a)*100).toFixed(2)}%">${y}</span>`).join('');
 return`<div class="gpg"><h2 class="h2">${esc(gPageName('chrono'))}</h2><p class="lead">${t('Tugmani bosib voqealarni ketma-ket ko‘ring yoki ro‘yxatdan sanani tanlang.')}</p>
 <div class="gch-now" id="gcn"></div>
 <div class="row" style="margin:10px 0"><button class="btn ghost" id="gcp">←</button><button class="btn" id="gcpl">${GS.play?'❚❚ '+t('To‘xtatish'):'▶ '+t('Ijro')}</button><button class="btn ghost" id="gcnx">→</button></div>
 <div class="gax" id="gax"><div class="gax-l"><i id="gaxp"></i></div>${C.map((c,i)=>`<button class="gdot" data-ci="${i}" style="left:${pos(i)}%" aria-label="${esc(c[0]+' '+c[1])}"></button>`).join('')}<div class="gax-t">${ticks}</div></div>
 <input class="inp" id="gcq" type="search" placeholder="${esc(t('Qidirish…'))}" aria-label="${esc(t('Qidirish…'))}"><div class="gtw"><table class="gtb gcl"><tbody id="gcb"></tbody></table></div></div>`}
function gChronoSet(i,scroll){
 const C=GD.chrono;GS.ci=(i+C.length)%C.length;const c=C[GS.ci],[a,b]=gRng();
 const n=$('#gcn');if(!n)return;
 n.innerHTML=`<span class="gby">${esc(c[0])}</span><p>${gi(c[1])}</p><small>${GS.ci+1} / ${C.length}</small>`;n.classList.remove('flip');void n.offsetWidth;n.classList.add('flip');
 $('#gaxp').style.width=((gyNum(c[0])-a)/(b-a)*100)+'%';
 $$('#gax .gdot').forEach((d,j)=>d.classList.toggle('on',j===GS.ci));
 $$('#gcb tr').forEach(r=>r.classList.toggle('on',+r.dataset.ci===GS.ci));
}
function gChronoList(){const q=($('#gcq').value||'').toLowerCase();$('#gcb').innerHTML=GD.chrono.map((c,i)=>[c,i]).filter(x=>!q||(x[0][0]+' '+x[0][1]).toLowerCase().includes(q)).map(x=>`<tr data-ci="${x[1]}"><th scope="row">${esc(x[0][0])}</th><td>${gi(x[0][1])}</td></tr>`).join('')||`<tr><td>${t('Hech narsa topilmadi.')}</td></tr>`;$$('#gcb tr').forEach(r=>r.classList.toggle('on',+r.dataset.ci===GS.ci))}
let gTm=0;const gStop=()=>{clearInterval(gTm);gTm=0;GS.play=0};
function gSync(){return`<div class="gpg"><h2 class="h2">${esc(gPageName('sync'))}</h2><p class="lead">${t('7-sinf O‘zbekiston ↔ Jahon tarixi kesishmasi. Savol shakli: «a) 673-yilda Poykandga yurgan Xuroson noibi kim? b) Shu davrda Xitoyda qaysi sulola hukmronlik qilgan?» Jadvalni yil bo‘yicha yodlang.')}</p><div class="gtw"><table class="gtb gsy"><thead><tr><th>${t('Yil')}</th><th>${t('Voqea')}</th><th>${t('Arab xalifasi / noib')}</th><th>${t('Shu paytda boshqa hududda')}</th></tr></thead><tbody>${GD.sync.map((r,i)=>`<tr style="--i:${i}" class="gb"><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c,j)=>`<td data-l="${esc([t('Voqea'),t('Arab xalifasi / noib'),t('Shu paytda boshqa hududda')][j])}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`}
function gExam(){return`<div class="gpg"><h2 class="h2">${esc(gPageName('exam'))}</h2><p class="lead">${t('2026-yil 31-oktabr imtihoni: 7-sinf Jahon tarixidan tushgan savollar (86 tadan 17 tasi). Avval javobni o‘zingiz o‘ylang, so‘ng ochib tekshiring.')}</p><div class="row" style="margin:6px 0 14px"><button class="btn ghost" id="gxa">${t('Hammasini ochish')}</button></div><div class="gxl">${GD.exam.map((e,i)=>`<div class="gxq gb" style="--i:${i}"><div class="gxh"><span class="gno">${esc(e[0])}</span><span class="gfl ${e[3]}">${e[3]==='new'?'+ '+t('qo‘shildi'):'✓ '+t('qo‘llanmada bor')}</span></div><p>${esc(e[1])}</p><button class="gxb" aria-expanded="false">${t('Javobni ko‘rish')}</button><div class="gxa" hidden><b>${gi(e[2])}</b></div></div>`).join('')}</div><p class="note">${t('«✓» — javob qo‘llanmada avvaldan bor edi; «+ qo‘shildi» — ma’lumot shu nashrda tegishli mavzuga qo‘shilgan.')}</p></div>`}
function gList(p,items){return`<div class="gpg"><h2 class="h2">${esc(gPageName(p))}</h2><ul class="gu gb">${items.map(x=>`<li>${gi(x)}</li>`).join('')}</ul></div>`}
function gPat(){return`<div class="gpg"><h2 class="h2">${esc(gPageName('pat'))}</h2><div class="tg2" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${GD.pat.map((r,i)=>`<div class="gb" style="--i:${i}"><b>${esc(r[0])}</b>${gi(r[1])}</div>`).join('')}</div></div>`}
function gTermsPg(){return`<div class="gpg"><h2 class="h2">${esc(gPageName('terms'))}</h2><p class="lead">${t('Barcha mavzulardagi atamalar bir joyda.')}</p><input class="inp" id="gtq" type="search" placeholder="${esc(t('Qidirish…'))}" aria-label="${esc(t('Qidirish…'))}"><div id="gtl" class="gtlist"></div></div>`}
function gTermsList(){const q=($('#gtq').value||'').toLowerCase();const L=gTerms().filter(r=>!q||(r[0]+' '+r[1]).toLowerCase().includes(q));$('#gtl').innerHTML=L.map(r=>`<div class="gtr"><b>${esc(r[0])}</b><p>${gi(r[1])}</p><button class="lnk" data-gt="${r[2]}">${esc(r[3])}</button></div>`).join('')||`<p class="note">${t('Hech narsa topilmadi.')}</p>`}
function gSearchRes(q){
 q=q.toLowerCase();const out=[];
 gTopics.forEach(x=>{if(x.t.toLowerCase().includes(q))out.push([x,x.t]);x.b.forEach(b=>{if(b[0]==='kv')b[2].forEach(r=>{if(r.join(' ').toLowerCase().includes(q))out.push([x,r[0]])});else if(b[0]==='u')b[1].forEach(s=>{if(s.toLowerCase().includes(q))out.push([x,s.replace(/\*\*/g,'').slice(0,90)])});else if(b[0]==='tip'&&b[1].toLowerCase().includes(q))out.push([x,b[1].slice(0,90)])})});
 return`<div class="gpg"><h2 class="h2">${t('Qidiruv natijalari')}: ${out.length}</h2><ul class="gres">${out.slice(0,60).map(o=>`<li><button data-gt="${o[0].id}"><small>${esc(o[0].t)}</small><b>${esc(o[1])}</b></button></li>`).join('')||`<li>${t('Hech narsa topilmadi.')}</li>`}</ul></div>`}
function guideRender(){
 const el=$('#gdx');if(!el)return;gStop();
 const pg=GS.q.length>1?'search':GS.page;
 let main='';
 if(pg==='search')main=gSearchRes(GS.q);
 else if(pg==='home')main=gHome();
 else if(pg==='topic')main=gTopic(gTopics.find(x=>x.id===GS.id));
 else if(pg==='chrono')main=gChrono();
 else if(pg==='sync')main=gSync();
 else if(pg==='exam')main=gExam();
 else if(pg==='gaps')main=gList('gaps',GD.gaps);
 else if(pg==='fix')main=gList('fix',GD.fixes);
 else if(pg==='pat')main=gPat();
 else if(pg==='terms')main=gTermsPg();
 el.innerHTML=`<div class="gbar"><div class="chips tp gsub">${[['j','Jahon tarixi'],['u','O‘zbekiston tarixi']].map(([k,n])=>`<button class="chip" data-gs="${k}" aria-pressed="${k===GS.s}">${t(n)}</button>`).join('')}</div><div class="chips tp">${[5,6,7,8,9,10,11].map(g=>`<button class="chip" ${GDS[g]?`data-gg="${g}" aria-pressed="${g===GS.g}"`:'disabled title="'+esc(t('Tez orada'))+'"'}>${g}-${t('sinf')}</button>`).join('')}</div><input class="inp" id="gq" type="search" value="${esc(GS.q)}" placeholder="${esc(t('Qo‘llanma bo‘ylab qidirish…'))}" aria-label="${esc(t('Qo‘llanma bo‘ylab qidirish…'))}"><button class="btn ghost" id="gtg">☰ ${t('Mundarija')}</button></div>
 ${LANG==='uz'?'':`<p class="note">${t('Bu bo‘limdagi matnlar o‘zbek tilida.')}</p>`}
 <div class="gdl${GS.toc?' tocopen':''}"><nav class="gtoc" aria-label="${esc(t('Mundarija'))}">${gToc()}</nav><div class="gmain" id="gmain">${main}</div></div>`;
 if(pg==='chrono'){gChronoList();gChronoSet(GS.ci)}
 if(pg==='terms')gTermsList();
}
function guideGo(p,id){GS.page=p;GS.id=id||null;GS.q='';GS.toc=0;guideRender();const m=$('#v-guide');scrollTo({top:m.offsetTop?0:0,behavior:RM?'auto':'smooth'})}
(()=>{
 const root=$('#gdx');
 root.addEventListener('click',e=>{
  const GSB=e.target.closest('[data-gs]');if(GSB){gSetS(GSB.dataset.gs);GS.ci=0;guideGo('home');return}
  const GG=e.target.closest('[data-gg]');if(GG){gSetG(+GG.dataset.gg);GS.ci=0;guideGo('home');return}
  const T=e.target.closest('[data-gt]');if(T){guideGo('topic',T.dataset.gt);return}
  const P=e.target.closest('[data-gp]');if(P){guideGo(P.dataset.gp);return}
  if(e.target.closest('#gtg')){GS.toc=!GS.toc;$('#gdx .gdl').classList.toggle('tocopen',!!GS.toc);return}
  const Z=e.target.closest('[data-gz]');if(Z){const s=Z.closest('.gmw').querySelector('svg'),k=Z.dataset.gz;if(k==='w')gGo(s,0,0,1000);else if(k==='r'){const r=s.dataset.rv.split(' ').map(Number);gGo(s,r[0],r[1],r[2])}else gZoom(s,k==='1'?1.6:1/1.6);return}
  if(e.target.closest('[data-gre]')){const w=e.target.closest('.gmw'),s=w.querySelector('svg'),c=s.cloneNode(true);s.replaceWith(c);return}
  if(e.target.closest('#gdone')){const id=GS.id,v=!gReadG()[id];gReadS(id,v);guideRender();return}
  const D1=e.target.closest('.gdot');if(D1){gStop();gChronoSet(+D1.dataset.ci);return}
  const R1=e.target.closest('#gcb tr[data-ci]');if(R1){gStop();gChronoSet(+R1.dataset.ci);$('#gcn').scrollIntoView({block:'center',behavior:RM?'auto':'smooth'});return}
  if(e.target.closest('#gcp')){gStop();gChronoSet(GS.ci-1);return}
  if(e.target.closest('#gcnx')){gStop();gChronoSet(GS.ci+1);return}
  if(e.target.closest('#gcpl')){const b=$('#gcpl');if(GS.play){gStop();b.textContent='▶ '+t('Ijro')}else{GS.play=1;b.textContent='❚❚ '+t('To‘xtatish');gTm=setInterval(()=>{if(!$('#gcn')){gStop();return}gChronoSet(GS.ci+1)},2200)}return}
  const X=e.target.closest('.gxb');if(X){const a=X.nextElementSibling;a.hidden=!a.hidden;X.setAttribute('aria-expanded',!a.hidden);X.textContent=a.hidden?t('Javobni ko‘rish'):t('Yashirish');return}
  if(e.target.closest('#gxa')){const all=$$('.gxa').some(a=>a.hidden);$$('.gxa').forEach(a=>a.hidden=!all);$$('.gxb').forEach(b=>{b.setAttribute('aria-expanded',all);b.textContent=all?t('Yashirish'):t('Javobni ko‘rish')});$('#gxa').textContent=all?t('Hammasini yopish'):t('Hammasini ochish');return}
 });
 const ptr=new Map();let pd0=0;
 root.addEventListener('wheel',e=>{const s=e.target.closest&&e.target.closest('svg.gm');if(!s)return;e.preventDefault();const r=s.getBoundingClientRect();gZoom(s,Math.exp(-e.deltaY*.0016),(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)},{passive:false});
 root.addEventListener('pointerdown',e=>{const s=e.target.closest('svg.gm');if(!s)return;ptr.set(e.pointerId,[e.clientX,e.clientY,s]);try{s.setPointerCapture(e.pointerId)}catch(_){}if(ptr.size===2){const [a,b]=[...ptr.values()];pd0=Math.hypot(a[0]-b[0],a[1]-b[1])}s.classList.add('dr')});
 root.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;const s=o[2],r=s.getBoundingClientRect();
  if(ptr.size===2){ptr.set(e.pointerId,[e.clientX,e.clientY,s]);const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd0&&d)gZoom(s,d/pd0,((a[0]+b[0])/2-r.left)/r.width,((a[1]+b[1])/2-r.top)/r.height);pd0=d;return}
  const [x,y,w]=s.getAttribute('viewBox').split(' ').map(Number),k=w/r.width;clearInterval(s._a);gSet(s,x-(e.clientX-o[0])*k,y-(e.clientY-o[1])*k,w);ptr.set(e.pointerId,[e.clientX,e.clientY,s])});
 const pe=e=>{const o=ptr.get(e.pointerId);if(o)o[2].classList.remove('dr');ptr.delete(e.pointerId);pd0=0};
 root.addEventListener('pointerup',pe);root.addEventListener('pointercancel',pe);
 root.addEventListener('input',e=>{
  if(e.target.id==='gcq')gChronoList();
  else if(e.target.id==='gtq')gTermsList();
  else if(e.target.id==='gq'){const v=e.target.value;GS.q=v;const was=GS.q.length>1;clearTimeout(gQt);gQt=setTimeout(()=>{guideRender();const i=$('#gq');if(i){i.focus();i.setSelectionRange(v.length,v.length)}},180)}
 });
})();
let gQt=0;
