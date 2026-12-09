// ---------- c18 scrolling ----------
DEMOS['parallax-scrolling'] = root => {
  const s = shell(root, Tx(1332));
  let k=.5;
  const scene=side=>`<div class="v2-box px-${side}" style="height:200px"><div style="height:520px;position:relative;background:linear-gradient(#bae6fd,#fef3c7 55%,#65a30d 56%,#365314)"><div class="px-far" style="position:absolute;left:0;right:0;top:80px;height:90px;background:linear-gradient(135deg,transparent 40%,#64748b 41%,#64748b 60%,transparent 61%) 0 0/120px 90px repeat-x"></div><div class="px-mid" style="position:absolute;left:0;right:0;top:170px;height:70px;background:linear-gradient(135deg,transparent 40%,#475569 41%,#475569 60%,transparent 61%) 0 0/80px 70px repeat-x"></div><div class="px-near" style="position:absolute;left:0;right:0;top:300px;font-size:40px;letter-spacing:12px;white-space:nowrap">🌲🌲🌲🌲🌲🌲</div><div style="position:absolute;left:14px;top:12px;font:700 18px var(--sans);color:#0f172a">Scroll ↓</div></div></div>`;
  s.body.innerHTML = pairHTML(Tx(1333), Tx(1334), scene);
  const g=$('.px-good',s.body); const upd=()=>{ const t=g.scrollTop; $('.px-far',g).style.transform=`translateY(${t*k}px)`; $('.px-mid',g).style.transform=`translateY(${t*k*.5}px)`; $('.px-near',g).style.transform=`translateY(${-t*k*.6}px)`; };
  g.addEventListener('scroll',upd,{passive:true}); s.add(rg(Tx(1335),0,1,.05,.5,v=>{k=v;upd();},v=>v.toFixed(2)));
};

DEMOS['scroll-reveal'] = root => {
  const s = shell(root, Tx(1336));
  const cards=()=>Array.from({length:8},(_,i)=>`<div class="sr-c" style="margin:14px 12px;padding:16px;border-radius:var(--r);background:var(--surface);font-size:13.5px"${Tx(1337,i+1)}"small"${Tx(1338)}`).join('');
  s.body.innerHTML = pairHTML(Tx(1339), Tx(1340), side=>`<div class="v2-box sr-${side}" style="height:200px">${cards()}</div>`);
  let io; const setup=()=>{ const box=$('.sr-good',s.body); $$('.sr-c',box).forEach(c=>{ c.style.opacity=RM?1:0; c.style.transform=RM?'none':'translateY(24px)'; c.style.transition='opacity .5s, transform .5s cubic-bezier(.2,.8,.2,1)'; }); box.scrollTop=0; if(io) io.disconnect(); io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.style.opacity=1; e.target.style.transform='none'; io.unobserve(e.target); } }),{root:box,threshold:.25}); $$('.sr-c',box).forEach(c=>io.observe(c)); };
  s.add(btn(Tx(1341),setup)); setup();
};

DEMOS['scroll-driven-animation'] = root => {
  const s = shell(root, Tx(1342));
  const sup = (window.CSS && CSS.supports) ? CSS.supports('animation-timeline: scroll()') : false;
  s.body.innerHTML = `<div class="pair"><div class="panel"><div class="tag good"${Tx(1343)}"row" style="gap:12px;align-items:flex-start"><div class="v2-box sd-box" style="height:190px;flex:1"><div style="height:640px;padding:12px;font-size:12px;color:var(--muted)"${Tx(1344)}"v2-center" style="width:110px;height:190px;background:var(--surface);border-radius:var(--r)"><div class="sd-shape" style="width:50px;height:50px;border-radius:var(--r);background:hsl(220 90% 60%)"></div></div></div><div class="readout sd-ro"></div></div><div class="panel"><div class="tag bad"${Tx(1345)}"v2-center" style="height:190px;background:var(--surface);border-radius:var(--r)"><div class="sd-time" style="width:50px;height:50px;border-radius:var(--r);background:hsl(220 90% 60%)"></div></div><div class="readout"${Tx(1346)}${sup?Tx(1347):Tx(1348)}</b></div></div></div>`;
  const box=$('.sd-box',s.body), sh=$('.sd-shape',s.body), ro=$('.sd-ro',s.body); const upd=()=>{ const p=box.scrollTop/(box.scrollHeight-box.clientHeight); sh.style.transform=`rotate(${p*360}deg) scale(${.6+p*1.1})`; sh.style.borderRadius='0'; sh.style.background=`hsl(${220+p*140} 90% 60%)`; ro.innerHTML=`${Tx(1349,Math.round(p*100))}`; };
  box.addEventListener('scroll',upd,{passive:true}); upd();
  const t=$('.sd-time',s.body); const loop=makeLoop(root,()=>{ const p=(performance.now()%3000)/3000; t.style.transform=`rotate(${p*360}deg) scale(${.6+p*1.1})`; t.style.background=`hsl(${220+p*140} 90% 60%)`; }); s.add(playBtn(loop));
};

DEMOS['sticky-scroll'] = root => {
  const s = shell(root, Tx(1350));
  const groups=[Tx(1351),Tx(1352),Tx(1353),Tx(1354),Tx(1355)];
  const list=sticky=>groups.map(g=>`<div>${sticky?`<div class="v2-sticky-h">${g}</div>`:`<div style="font-weight:700;font-size:12px;padding:4px 12px;background:var(--surface2)">${g}</div>`}${[1,2,3,4].map(i=>`<div class="v2-li"${Tx(1356,g,i)}`).join('')}</div>`).join('');
  s.body.innerHTML = pairHTML(Tx(1357), 'position: sticky', side=>`<div class="v2-box" style="height:210px">${list(side==='good')}</div>`);
};

DEMOS['horizontal-scroll'] = root => {
  const s = shell(root, Tx(1358));
  const cards=Array.from({length:8},(_,i)=>`<div style="flex:none;width:${'WIDTH'}px;height:90px;border-radius:var(--r);background:${['#c7d2fe','#fbcfe8','#bbf7d0','#fde68a'][i%4]};color:#111;display:flex;align-items:flex-end;padding:8px;font-weight:600;font-size:13px"${Tx(1359,i+1)}`).join('');
  s.body.innerHTML = pairHTML(Tx(1360), Tx(1361), side=>`<div style="position:relative"><div class="hs-${side}" tabindex="0" aria-label="${Tx(1362)}" style="display:flex;gap:10px;overflow-x:auto;scrollbar-width:${side==='bad'?'none':'auto'};padding-bottom:6px;scroll-snap-type:x proximity">${cards.replace(/WIDTH/g, side==='bad'?'100%':'72%')}</div>${side==='good'?'<div class="hs-fade" style="position:absolute;right:0;top:0;bottom:6px;width:36px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none"></div>':''}</div>${side==='good'?'<div class="row" style="margin-top:6px"><button class="btn sm" data-d="-1">←</button><button class="btn sm" data-d="1">→</button></div>':''}`);
  const g=$('.hs-good',s.body); $$('[data-d]',s.body).forEach(b=>b.onclick=()=>g.scrollBy({left:g.clientWidth*.6*b.dataset.d,behavior:RM?'auto':'smooth'}));
  const fade=$('.hs-fade',s.body); const upd=()=>{ fade.style.opacity=g.scrollLeft+g.clientWidth>=g.scrollWidth-2?0:1; }; g.addEventListener('scroll',upd,{passive:true});
  $$('.hs-bad > div',s.body).forEach(d=>d.style.scrollSnapAlign='start');
};

DEMOS['scroll-progress'] = root => {
  const s = shell(root, Tx(1363));
  const art=Array.from({length:14},(_,i)=>`<p style="margin:0 0 10px;font-size:13px"${Tx(1364,i+1)}`).join('');
  s.body.innerHTML = pairHTML(Tx(1365), Tx(1366), side=>`<div class="v2-box sp-${side}" style="height:200px">${side==='good'?'<div style="position:sticky;top:0;z-index:2;background:var(--bg)"><div class="spb" style="height:4px;background:var(--accent);width:0"></div><div class="small spt" style="padding:2px 12px;text-align:right">0%</div></div>':''}<div style="padding:8px 12px">${art}</div></div>`);
  const g=$('.sp-good',s.body); g.addEventListener('scroll',()=>{ const p=g.scrollTop/(g.scrollHeight-g.clientHeight); $('.spb',g).style.width=(p*100)+'%'; $('.spt',g).textContent=Math.round(p*100)+'%'; },{passive:true});
};

DEMOS['scroll-scrubbing'] = root => {
  const s = shell(root, Tx(1367));
  const FR=60, W=260, Hh=190; const {c,ctx}=makeCanvas(W,Hh);
  s.body.innerHTML = `<div class="row" style="align-items:flex-start;gap:14px;flex-wrap:nowrap"><div class="v2-box ss-box" style="height:200px;flex:1;min-width:0"><div style="height:900px;padding:10px;font-size:12px;color:var(--muted)"${Tx(1368)}"ss-cv" style="flex:none;width:min(260px,52%)"></div></div><div class="readout ss-ro"></div>`;
  $('.ss-cv',s.body).appendChild(c); const box=$('.ss-box',s.body), ro=$('.ss-ro',s.body);
  const draw=f=>{ const p=f/(FR-1); ctx.fillStyle=`hsl(${230-p*200} 70% ${20+p*10}%)`; ctx.fillRect(0,0,W,Hh); const x=30+p*200, y=Hh-30-Math.sin(p*Math.PI)*120; ctx.fillStyle='#fde68a'; ctx.beginPath(); ctx.arc(x,y,16+p*8,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.7)'; for(let i=0;i<10;i++){ const q=Math.max(0,p-i*.012); ctx.globalAlpha=.5-i*.045; ctx.beginPath(); ctx.arc(30+q*200,Hh-30-Math.sin(q*Math.PI)*120,5,0,7); ctx.fill(); } ctx.globalAlpha=1; ctx.fillStyle='#fff'; ctx.font='12px var(--mono), monospace'; ctx.fillText(`frame ${f+1}/${FR}`,8,16); ro.innerHTML=`${Tx(1369,f+1,FR)}`; };
  const upd=()=>{ const p=box.scrollTop/(box.scrollHeight-box.clientHeight); draw(Math.round(p*(FR-1))); sl.value=Math.round(p*(FR-1)); };
  const slw=h(Tx(1370)); const sl=$('input',slw); sl.oninput=()=>{ box.scrollTop=sl.value/(FR-1)*(box.scrollHeight-box.clientHeight); };
  s.add(slw); box.addEventListener('scroll',upd,{passive:true}); draw(0);
};

DEMOS.scrollytelling = root => {
  const s = shell(root, Tx(1371));
  const steps=[Tx(1372),Tx(1373),Tx(1374),Tx(1375)];
  const data=[22,31,48,55,63], desk=[70,62,50,44,37];
  s.body.innerHTML = `<div class="row" style="align-items:flex-start;gap:12px;flex-wrap:nowrap"><div class="v2-box st-box" style="height:220px;flex:1;min-width:0">${steps.map((t,i)=>`<div class="st-s" data-i="${i}" style="min-height:190px;padding:14px 12px;font-size:13.5px;border-bottom:1px solid var(--line)">${t}</div>`).join('')}<div style="height:60px"></div></div><div style="flex:none;width:min(240px,48%)"><svg class="svgfig st-svg" viewBox="0 0 200 170" role="img" aria-label="${Tx(1376)}"></svg></div></div>`;
  const svg=$('.st-svg',s.body); const draw=n=>{ svg.innerHTML=`<line x1="10" y1="150" x2="190" y2="150" style="stroke:var(--line2)"/>${data.map((v,i)=>{ const hl = n===0?true: n===1? i===2 : n===2? i===4 : true; const col = n===3?'var(--good)': 'var(--accent)'; return `<rect x="${22+i*34}" y="${150-v*2}" width="22" height="${v*2}" style="fill:${col};opacity:${hl?1:.25};transition:all .3s"/><text x="${33+i*34}" y="${144-v*2}" text-anchor="middle" font-size="9" style="opacity:${hl?1:0}">${v}%</text><text x="${33+i*34}" y="162" text-anchor="middle" font-size="9" style="fill:var(--muted)"${Tx(1377,i+1)}`; }).join('')}${n>=2?`<polyline points="${desk.map((v,i)=>`${33+i*34},${150-v*2}`).join(' ')}" fill="none" style="stroke:var(--warn);stroke-width:2"/><text x="194" y="${150-desk[4]*2}" text-anchor="end" font-size="9" style="fill:var(--warn)"${Tx(1378)}`:''}`; };
  const box=$('.st-box',s.body); const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) { draw(+e.target.dataset.i); $$('.st-s',box).forEach(x=>x.style.background=x===e.target?'var(--surface)':''); } }),{root:box,threshold:.6}); $$('.st-s',box).forEach(x=>io.observe(x)); draw(0);
};

DEMOS['infinite-scroll'] = root => {
  const s = shell(root, Tx(1379));
  s.body.innerHTML = pairHTML(Tx(1380), Tx(1381), side=>`<div class="v2-box is2-${side}" style="height:200px"><div class="is2-list"></div><div class="is2-end" style="padding:10px 12px;font-size:12px;background:var(--surface2)">${side==='bad'?'':Tx(1382)}<a href="#t-infinite-scroll" style="margin-left:6px"${Tx(1383)}"#t-infinite-scroll"${Tx(1384)}"readout"></div>`);
  $$('.v2-box',s.body).forEach(box=>{ const bad=box.classList.contains('is2-bad'), list=$('.is2-list',box), ro=box.nextElementSibling; let n=0, loading=false; const add=k=>{ for(let i=0;i<k;i++) list.insertAdjacentHTML('beforeend',`<div class="v2-li"${Tx(1385,++n)}`); ro.innerHTML=`${Tx(1386,n)}${bad?Tx(1387)+(n>40?'no':'')+'">'+(box.scrollTop+box.clientHeight>=box.scrollHeight-2?Tx(1388):Tx(1389))+'</b>':''}`; };
    add(10);
    if(bad){ const chk_=()=>{ if(!loading && box.scrollTop+box.clientHeight>=box.scrollHeight-120){ loading=true; add(10); loading=false; } }; box.addEventListener('scroll',chk_,{passive:true}); }
    else { $('.is2-more',box).onclick=()=>{ add(10); }; }
  });
};
