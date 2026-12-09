// ---------- c20 layout ----------
DEMOS['masonry-layout'] = root => {
  const s = shell(root, Tx(1448));
  let cols=3; const hs=[60,100,80,120,70,90,110,65,95,75,105,85];
  const col=['#c7d2fe','#fbcfe8','#bbf7d0','#fde68a','#bae6fd'];
  s.body.innerHTML = pairHTML(Tx(1449), Tx(1450), side=>`<div class="ml-${side}"></div>`);
  const mk=(i)=>`<div style="height:${hs[i]}px;border-radius:var(--r);background:${col[i%5]};color:#111;font:600 12px var(--sans);padding:6px">${i+1}</div>`;
  const draw=()=>{ const bad=$('.ml-bad',s.body); bad.style.cssText=`display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;align-items:start`; bad.innerHTML=hs.map((_,i)=>mk(i)).join(''); const g=$('.ml-good',s.body); g.style.cssText=`display:flex;gap:8px;align-items:flex-start`; const cs=Array.from({length:cols},()=>{ const d=document.createElement('div'); d.style.cssText='flex:1;display:flex;flex-direction:column;gap:8px;min-width:0'; d._h=0; return d; }); hs.forEach((hh,i)=>{ const c=cs.reduce((a,b)=>b._h<a._h?b:a); c.insertAdjacentHTML('beforeend',mk(i)); c._h+=hh+8; }); g.innerHTML=''; cs.forEach(c=>g.appendChild(c)); };
  s.add(rg(Tx(1451),2,5,1,3,v=>{cols=v;draw();}));
};

DEMOS['split-screen'] = root => {
  const s = shell(root, Tx(1452));
  let stack=false, pct=50;
  s.body.innerHTML = `<div class="sc-st v2-stage" style="height:150px;display:flex;border:1px solid var(--line)"><div class="sc-a" style="background:#e0e7ff;color:#111;padding:12px;font-size:13px;overflow:hidden"${Tx(1453)}"sc-h" role="separator" aria-orientation="vertical" tabindex="0" aria-valuenow="50" aria-valuemin="15" aria-valuemax="85" style="flex:none;width:10px;background:var(--line2);cursor:col-resize;touch-action:none"></div><div class="sc-b" style="background:#fce7f3;color:#111;padding:12px;font-size:13px;flex:1;overflow:hidden"${Tx(1454)}"readout sc-ro"></div>`;
  const st=$('.sc-st',s.body), a=$('.sc-a',s.body), hd=$('.sc-h',s.body), ro=$('.sc-ro',s.body); const set=p=>{ pct=clamp(p,15,85); a.style.flex=`0 0 ${pct}%`; hd.setAttribute('aria-valuenow',Math.round(pct)); ro.textContent=`${Math.round(pct)} : ${Math.round(100-pct)}`; };
  hd.addEventListener('pointerdown',e=>{ hd.setPointerCapture(e.pointerId); hd._d=true; }); hd.addEventListener('pointermove',e=>{ if(!hd._d) return; const r=st.getBoundingClientRect(); set(stack?(e.clientY-r.top)/r.height*100:(e.clientX-r.left)/r.width*100); }); hd.addEventListener('pointerup',()=>hd._d=false); hd.addEventListener('pointercancel',()=>hd._d=false);
  hd.addEventListener('keydown',e=>{ const k=stack?['ArrowUp','ArrowDown']:['ArrowLeft','ArrowRight']; if(e.key===k[0]){ set(pct-5); e.preventDefault(); } if(e.key===k[1]){ set(pct+5); e.preventDefault(); } });
  s.add(seg([[false,Tx(1455)],[true,Tx(1456)]],false,v=>{ stack=v; st.style.flexDirection=v?'column':'row'; hd.style.width=v?'':'10px'; hd.style.height=v?'10px':''; hd.style.cursor=v?'row-resize':'col-resize'; hd.setAttribute('aria-orientation',v?'horizontal':'vertical'); a.style.flex=''; set(50); },Tx(1457))); set(50);
};

DEMOS['asymmetric-layout'] = root => {
  const s = shell(root, Tx(1458));
  s.add(chk(Tx(1459),false,v=>$$('.al-c',s.body).forEach(e=>e.style.display=v?'':'none')));
  s.body.innerHTML = pairHTML(Tx(1460), Tx(1461), side=>side==='bad'?`<div class="v2-hero" style="min-height:170px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;position:relative"><div style="width:40px;height:40px;border-radius:50%;background:var(--accent)"></div><b style="font-size:20px">Design Vocabulary</b><span class="small"${Tx(1462)}"al-c" style="display:none;position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:var(--warn)"></i></div>`:`<div class="v2-hero" style="min-height:170px;position:relative"><b style="display:block;font-size:30px;line-height:1.05;margin-top:12px;max-width:60%">Design<br>Vocabulary</b><span class="small" style="position:absolute;left:16px;bottom:14px"${Tx(1463)}"position:absolute;right:16px;bottom:16px;width:70px;height:96px;border-radius:var(--r);background:var(--accent)"></div><i class="al-c" style="display:none;position:absolute;left:45%;top:55%;width:10px;height:10px;margin:-5px;border-radius:50%;background:var(--warn)"></i></div>`);
};

DEMOS['hero-section'] = root => {
  const s = shell(root, Tx(1464));
  const on={h:true,sub:true,cta:true,vis:true};
  s.add(chk(Tx(1465),true,v=>{on.h=v;paint();})); s.add(chk(Tx(1466),true,v=>{on.sub=v;paint();})); s.add(chk(Tx(1467),true,v=>{on.cta=v;paint();})); s.add(chk(Tx(1468),true,v=>{on.vis=v;paint();}));
  s.body.innerHTML = `<div class="v2-hero" style="min-height:220px;display:grid;grid-template-columns:1.2fr 1fr;gap:14px;align-items:center"><div class="hs-t"></div><div class="hs-v"></div><div class="v2-fold" style="top:200px"${Tx(1469)}"readout hs-ro"></div>`;
  const t=$('.hs-t',s.body), v=$('.hs-v',s.body), ro=$('.hs-ro',s.body);
  function paint(){ t.innerHTML=(on.h?Tx(1470):Tx(1471))+(on.sub?Tx(1472):'')+(on.cta?Tx(1473):''); v.innerHTML=on.vis?'<div style="height:130px;border-radius:var(--r);background:linear-gradient(135deg,#c7d2fe,#fbcfe8);position:relative"><div style="position:absolute;left:12px;right:12px;top:12px;height:10px;border-radius:var(--r);background:#fff8"></div><div style="position:absolute;left:12px;width:60%;top:34px;height:8px;border-radius:var(--r);background:#fff8"></div><div style="position:absolute;left:12px;width:75%;top:50px;height:8px;border-radius:var(--r);background:#fff8"></div></div>':''; const miss=[!on.h&&Tx(1474),!on.sub&&Tx(1475),!on.cta&&Tx(1476),!on.vis&&Tx(1477)].filter(Boolean); ro.innerHTML=miss.length?`${Tx(1478)}"no">${miss.join(', ')}</b>`:Tx(1479); }
  paint();
};

DEMOS['sticky-navigation'] = root => {
  const s = shell(root, Tx(1480));
  s.body.innerHTML = pairHTML(Tx(1481), Tx(1482), side=>`<div class="v2-box sn-${side}" style="height:210px;${side==='good'?'scroll-padding-top:42px':''}"><div style="position:sticky;top:0;z-index:3;background:var(--primary);color:var(--on-primary);padding:10px 12px;font-size:13px;display:flex;gap:12px;height:40px;align-items:center"${Tx(1483)}"#" class="sn-a" data-t="1" style="color:inherit"${Tx(1484)}"#" class="sn-a" data-t="3" style="color:inherit"${Tx(1485)}${Array.from({length:4},(_,i)=>`<section id="sn-${side}-${i+1}" style="padding:12px;min-height:150px"><h4 style="margin:0 0 6px"${Tx(1486,i+1)}"small"${Tx(1487)}`).join('')}</div>`);
  $$('.sn-a',s.body).forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); const box=a.closest('.v2-box'); const side=box.classList.contains('sn-good')?'good':'bad'; const t=$(`#sn-${side}-${a.dataset.t}`,box); t.scrollIntoView({block:'start',behavior:RM?'auto':'smooth'}); }));
};

DEMOS['responsive-grid'] = root => {
  const s = shell(root, Tx(1488));
  let w=100;
  s.body.innerHTML = `<div class="rgw" style="margin:0 auto;width:100%;transition:width .1s"><div class="pair" style="gap:12px">${['bad','good'].map(side=>`<div class="panel"><div class="tag ${side}">${side==='bad'?Tx(1489):'repeat(auto-fit, minmax(80px, 1fr))'}</div><div class="rg-${side}" style="display:grid;gap:6px;grid-template-columns:${side==='bad'?'repeat(4,1fr)':'repeat(auto-fit,minmax(80px,1fr))'}">${Array.from({length:8},(_,i)=>`<div style="height:46px;border-radius:var(--r);background:${['#c7d2fe','#fbcfe8','#bbf7d0','#fde68a'][i%4]};color:#111;font-size:11px;padding:4px;overflow:hidden;word-break:keep-all"${Tx(1490,i+1)}`).join('')}</div><div class="readout rg-ro-${side}"></div></div>`).join('')}</div></div>`;
  const wrap=$('.rgw',s.body); const ro=()=>{ ['bad','good'].forEach(k=>{ const g=$('.rg-'+k,s.body); const n=getComputedStyle(g).gridTemplateColumns.split(' ').length; const cw=g.children[0].getBoundingClientRect().width; $('.rg-ro-'+k,s.body).innerHTML=`${Tx(1491,n)}"${cw<50?'no':''}">${Math.round(cw)}</b>px`; }); };
  s.add(rg(Tx(1492),30,100,5,100,v=>{ wrap.style.width=v+'%'; ro(); },v=>v+'%'));
  new ResizeObserver(()=>requestAnimationFrame(ro)).observe(wrap);
};

DEMOS['floating-action-button'] = root => {
  const s = shell(root, Tx(1493));
  s.body.innerHTML = pairHTML(Tx(1494), Tx(1495), side=>`<div style="position:relative"><div class="v2-box fab-${side}" style="height:200px">${Array.from({length:10},(_,i)=>`<div class="v2-li"${Tx(1496,i+1)}${i===9?Tx(1497):''}<span style="float:right;color:var(--muted)">›</span></div>`).join('')}<div style="height:${side==='good'?72:0}px"></div></div><button class="fab-b" aria-label="${Tx(1498)}" style="position:absolute;right:14px;bottom:14px;height:48px;min-width:48px;border-radius:var(--r);border:0;background:var(--primary);color:var(--on-primary);font:600 14px var(--sans);padding:0 16px;box-shadow:0 6px 16px rgba(0,0,0,.3);cursor:pointer;transition:all .2s">✎ <span class="fl"${Tx(1499)}`);
  const g=$('.fab-good',s.body), gb=$$('.fab-b',s.body)[1]; let last=0; g.addEventListener('scroll',()=>{ const d=g.scrollTop-last; last=g.scrollTop; if(Math.abs(d)<2) return; const small=d>0; $('.fl',gb).style.display=small?'none':''; gb.style.padding=small?'0 14px':'0 16px'; },{passive:true});
};

DEMOS['bottom-sheet'] = root => {
  const s = shell(root, Tx(1500));
  s.add(chk(Tx(1501),false,v=>$('.bs-thumb',s.body).style.display=v?'block':'none'));
  s.body.innerHTML = `<div class="v2-stage v2-mapbg bs-st" style="height:300px;touch-action:none"><div style="position:absolute;left:12px;top:12px;font-size:12px;background:var(--bg);padding:4px 8px;border-radius:var(--r)"${Tx(1502)}"bs-thumb" style="display:none;position:absolute;left:0;right:0;bottom:0;height:42%;background:rgba(34,197,94,.18);border-top:1px dashed var(--good);font-size:10px;color:var(--good);padding:2px 6px;pointer-events:none"${Tx(1503)}"v2-sheet bs-sh" style="height:240px"><div class="grab" tabindex="0" role="slider" aria-label="${Tx(1504)}" aria-valuemin="0" aria-valuemax="2" aria-valuenow="0"></div><div style="padding:0 14px;font-size:13.5px"${Tx(1505)}"small"${Tx(1506)}"v2-li" style="border:0"${Tx(1507)}"v2-li" style="border:0"${Tx(1508)}"readout bs-ro"></div>`;
  const st=$('.bs-st',s.body), sh=$('.bs-sh',s.body), gr=$('.grab',sh), ro=$('.bs-ro',s.body); const names=[Tx(1509),Tx(1510),Tx(1511)]; let snap=0, y=0, dragging=false, y0=0, off0=0, samples=[];
  const H=()=>sh.offsetHeight, S=()=>st.clientHeight; const pos=[()=>H()-70,()=>H()-S()*.55,()=>Math.max(0,H()-(S()-10))];
  const set=(v,anim)=>{ sh.style.transition=anim?'transform .3s cubic-bezier(.2,.8,.2,1)':'none'; sh.style.transform=`translateY(${v}px)`; y=v; };
  const go=i=>{ snap=clamp(i,0,2); set(pos[snap](),!RM); gr.setAttribute('aria-valuenow',snap); ro.textContent=`${Tx(1512,names[snap])}`; };
  sh.style.height='auto'; sh.style.minHeight=(S()-10)+'px'; sh.style.height=(S()-10)+'px'; sh.style.top='auto';
  gr.addEventListener('pointerdown',e=>{ gr.setPointerCapture(e.pointerId); dragging=true; y0=e.clientY; off0=y; samples=[{y:e.clientY,t:performance.now()}]; });
  gr.addEventListener('pointermove',e=>{ if(!dragging) return; set(clamp(off0+e.clientY-y0,pos[2](),pos[0]()+30),false); const n=performance.now(); samples.push({y:e.clientY,t:n}); samples=samples.filter(q=>n-q.t<100); });
  const up=()=>{ if(!dragging) return; dragging=false; const v=samples.length>1?(samples.at(-1).y-samples[0].y)/Math.max(16,samples.at(-1).t-samples[0].t)*1000:0; const proj=y+v*.2; let best=0,bd=1e9; pos.forEach((p,i)=>{ const d=Math.abs(p()-proj); if(d<bd){ bd=d; best=i; } }); go(best); }; gr.addEventListener('pointerup',up); gr.addEventListener('pointercancel',up);
  gr.addEventListener('keydown',e=>{ if(e.key==='ArrowUp'){ go(snap+1); e.preventDefault(); } if(e.key==='ArrowDown'){ go(snap-1); e.preventDefault(); } });
  setTimeout(()=>go(0),0);
};

DEMOS.drawer = root => {
  const s = shell(root, Tx(1513));
  let mode='overlay', open=false;
  s.body.innerHTML = `<div class="v2-stage dr-st" style="height:200px;border:1px solid var(--line);background:var(--bg)"><div class="dr-main" style="position:absolute;inset:0;padding:12px;transition:transform .3s cubic-bezier(.2,.8,.2,1)"><button class="btn dr-open"${Tx(1514)}"small" style="margin-top:10px"${Tx(1515)}"dr-scrim" style="position:absolute;inset:0;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity .3s"></div><div class="dr-pn" role="dialog" aria-label="${Tx(1516)}" style="position:absolute;left:0;top:0;bottom:0;width:150px;background:var(--bg);border-right:1px solid var(--line2);transform:translateX(-100%);transition:transform .3s cubic-bezier(.2,.8,.2,1);padding:10px;box-shadow:4px 0 16px rgba(0,0,0,.15);visibility:hidden"><button class="btn sm dr-close" style="margin-bottom:8px"${Tx(1517)}"v2-li" style="border:0"${Tx(1518)}"v2-li" style="border:0"${Tx(1519)}"v2-li" style="border:0"${Tx(1520)}"readout dr-ro"></div>`;
  const pn=$('.dr-pn',s.body), main=$('.dr-main',s.body), sc=$('.dr-scrim',s.body), ob=$('.dr-open',s.body), ro=$('.dr-ro',s.body);
  const apply=()=>{ pn.style.visibility='visible'; pn.style.transform=open?'none':'translateX(-100%)'; main.style.transform=(open&&mode==='push')?'translateX(150px)':'none'; sc.style.opacity=(open&&mode==='overlay')?1:0; sc.style.pointerEvents=(open&&mode==='overlay')?'auto':'none'; if(!open) setTimeout(()=>{ if(!open) pn.style.visibility='hidden'; },RM?0:300); ro.textContent=open?`${Tx(1521)}${mode==='overlay'?Tx(1522):Tx(1523)}`:Tx(1524); };
  const op=()=>{ open=true; apply(); setTimeout(()=>$('.dr-close',s.body).focus(),30); }, cl=()=>{ open=false; apply(); ob.focus(); };
  ob.onclick=op; $('.dr-close',s.body).onclick=cl; sc.onclick=cl; s.body.addEventListener('keydown',e=>{ if(e.key==='Escape'&&open) cl(); });
  s.add(seg([['overlay',Tx(1525)],['push',Tx(1526)]],'overlay',v=>{mode=v;if(open)apply();},Tx(1527))); apply();
};

DEMOS.lightbox = root => {
  const s = shell(root, Tx(1528));
  const cols=['#ef4444','#f59e0b','#10b981','#3b82f6'];
  s.body.innerHTML = pairHTML(Tx(1529), Tx(1530), side=>`<div class="lbw v2-stage" data-side="${side}" style="height:140px;background:var(--surface)"><div class="v2-thumbs" style="padding:8px">${cols.map((c,i)=>`<button data-i="${i}" aria-label="${Tx(1531,i+1)}" style="background:${c}"></button>`).join('')}</div><div class="v2-lb" role="dialog" aria-modal="true" aria-label="${Tx(1532)}"><div class="lb-img" style="width:70%;height:60%;border-radius:var(--r)"></div><div class="small lb-cap" style="color:#ddd"></div>${side==='good'?Tx(1533):''}</div></div>`);
  $$('.lbw',s.body).forEach(w=>{ const good=w.dataset.side==='good', lb=$('.v2-lb',w), img=$('.lb-img',lb), cap=$('.lb-cap',lb); let cur=0, opener=null; const show=i=>{ cur=(i+4)%4; img.style.background=cols[cur]; cap.textContent=good?`${cur+1} / 4`:''; };
    const close=()=>{ lb.classList.remove('open'); if(good&&opener) opener.focus(); };
    $$('.v2-thumbs button',w).forEach(b=>b.onclick=()=>{ opener=b; show(+b.dataset.i); lb.classList.add('open'); if(good) $('.lb-x',lb).focus(); });
    if(!good) lb.addEventListener('click',close);
    if(good){ $('.lb-x',lb).onclick=close; $('.lb-p',lb).onclick=()=>show(cur-1); $('.lb-n',lb).onclick=()=>show(cur+1); lb.addEventListener('click',e=>{ if(e.target===lb) close(); }); w.addEventListener('keydown',e=>{ if(!lb.classList.contains('open')) return; if(e.key==='Escape') close(); if(e.key==='ArrowRight') show(cur+1); if(e.key==='ArrowLeft') show(cur-1); if(e.key==='Tab'){ const f=$$('button',lb); const i=f.indexOf(document.activeElement); e.preventDefault(); f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus(); } }); }
  });
};

DEMOS['alignment'] = root => {
  const s = shell(root, Tx(1690));
  const bar = (w, extra='') => `<i style="display:block;height:5px;background:var(--line2);width:${w}%;${extra}"></i>`;
  const page = side => {
    const bad = side==='bad';
    // bad: the header's container is inset differently and uses a smaller column gap than the body grid
    const hdrCols = bad ? '56px minmax(0,1fr)' : '72px minmax(0,1fr)';
    const hdrGap = bad ? '8px' : '14px';
    const hdrPad = bad ? '0 28px 0 4px' : '0 12px';
    return `<div class="al-page" style="position:relative;border:1px solid var(--line);background:var(--bg);font-size:.6875rem;overflow:hidden">
      <div style="padding:${hdrPad};border-bottom:1px solid var(--line);background:var(--surface)">
        <div style="display:grid;grid-template-columns:${hdrCols};column-gap:${hdrGap};align-items:center;height:26px">
          <b style="font-weight:600;white-space:nowrap;overflow:hidden">${Tx(1694)}</b>
          <div style="display:flex;justify-content:flex-end;gap:4px;align-items:center"><span style="height:12px;flex:1;max-width:64px;border:1px solid var(--line2);display:inline-block"></span><span style="width:12px;height:12px;border:1px solid var(--ctl-border);display:inline-block"></span></div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:72px minmax(0,1fr);column-gap:14px;padding:8px 12px 12px">
        <div style="color:var(--muted);display:flex;flex-direction:column;gap:5px"><span style="font-family:var(--mono);font-size:.625rem;line-height:1.2;white-space:nowrap">${Tx(1695)}</span>${bar(90)}${bar(70)}${bar(80)}</div>
        <div style="display:flex;flex-direction:column;gap:5px">${bar(60,'height:8px;background:var(--fg);opacity:.75')}${bar(100)}${bar(92)}${bar(84)}<div style="margin-top:4px;height:30px;border:1px solid var(--line);background:var(--surface)"></div></div>
      </div>
      <div class="al-guide" aria-hidden="true" style="position:absolute;top:0;bottom:0;left:12px;border-left:1px dashed var(--bad);display:none"></div>
      <div class="al-guide" aria-hidden="true" style="position:absolute;top:0;bottom:0;right:12px;border-left:1px dashed var(--bad);display:none"></div>
    </div>`;
  };
  s.body.innerHTML = pairHTML(Tx(1691), Tx(1692), page);
  let on = true;
  const set = () => $$('.al-guide', s.body).forEach(g => g.style.display = on ? 'block' : 'none');
  s.add(chk(Tx(1693), true, v => { on = v; set(); }));
  set();
};
