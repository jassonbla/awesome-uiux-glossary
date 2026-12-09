// ---------- c19 typography effects ----------
DEMOS['kinetic-typography'] = root => {
  const s = shell(root, Tx(1390));
  let amp=10, spd=3, text='KINETIC TYPE';
  s.body.innerHTML = `<input class="field" value="${text}" aria-label="${Tx(1391)}" maxlength="20" style="margin-bottom:10px">` + pairHTML(Tx(1392), Tx(1393), side=>`<div class="kt-${side} v2-kin v2-center" style="height:90px;background:var(--surface);border-radius:var(--r);font:800 28px var(--sans)"></div>`);
  const mount=()=>{ ['bad','good'].forEach(k=>{ const e=$('.kt-'+k,s.body); e.innerHTML=''; [...text].forEach(ch=>{ const sp=document.createElement('span'); sp.textContent=ch; e.appendChild(sp); }); e.setAttribute('aria-label',text); }); };
  $('input',s.body).oninput=e=>{ text=e.target.value||' '; mount(); };
  let t=0; const loop=makeLoop(root,dt=>{ t+=dt; $$('.kt-good span',s.body).forEach((sp,i)=>{ sp.style.transform=`translateY(${Math.sin(t*spd+i*.6)*amp}px)`; sp.style.fontWeight=600+Math.round((Math.sin(t*spd+i*.6)+1)*150); }); });
  s.add(playBtn(loop)); s.add(rg(Tx(1394),0,24,1,10,v=>{amp=v;},v=>v+'px')); s.add(rg(Tx(1395),.5,8,.5,3,v=>{spd=v;},v=>v)); mount();
};

DEMOS['typewriter-effect'] = root => {
  const s = shell(root, Tx(1396));
  let cps=18; const full=Tx(1397); let timer=0;
  s.body.innerHTML = pairHTML(Tx(1398), Tx(1399), side=>`<div class="tw-${side}" style="min-height:96px;padding:12px;background:var(--surface);border-radius:var(--r);font-size:14px" ${side==='good'?`role="text" aria-label="${full}"`:''}></div><div class="readout"></div>`);
  const run=()=>{ clearInterval(timer); const e=$('.tw-good',s.body); $('.tw-bad',s.body).textContent=full; let i=0; const ro=$$('.readout',s.body)[1]; if(RM){ e.textContent=full; ro.textContent=Tx(1400); return; } timer=setInterval(()=>{ i++; e.innerHTML=full.slice(0,i).replace(/</g,'&lt;')+'<span style="display:inline-block;width:2px;height:1em;background:var(--fg);vertical-align:-2px;animation:spin 0s"></span>'; ro.textContent=`${Tx(1401,i,full.length,(full.length/cps).toFixed(1))}`; if(i>=full.length){ clearInterval(timer); ro.textContent+=Tx(1402); e.textContent=full; } },1000/cps); };
  s.add(btn(Tx(1403),run,'primary')); s.add(rg(Tx(1404),4,60,2,18,v=>{cps=v;},v=>v+Tx(1405))); run();
};

DEMOS['text-scramble'] = root => {
  const s = shell(root, Tx(1406));
  const phrases=['DECRYPTING SIGNAL',Tx(1407),'Design Vocabulary','LEVEL UP'], chars='!<>-_\\/[]{}—=+*^?#ABCDEFGHIJ0123456789'; let idx=0, raf=0;
  s.body.innerHTML = `<div class="v2-center" style="height:100px;background:#0b0b10;border-radius:var(--r)"><button class="ts btn" style="background:transparent;border:1px solid #444;color:#7dd3fc;font:700 20px var(--mono);padding:10px 18px" aria-live="polite"></button></div>`;
  const e=$('.ts',s.body); const go=txt=>{ cancelAnimationFrame(raf); e.setAttribute('aria-label',txt); if(RM){ e.textContent=txt; return; } const q=[...txt].map((c,i)=>({to:c,start:Math.floor(Math.random()*12),end:12+i*2+Math.floor(Math.random()*8),ch:''})); let f=0; const step=()=>{ let out='',done=0; q.forEach(o=>{ if(f>=o.end){ out+=o.to; done++; } else if(f>=o.start){ if(!o.ch||Math.random()<.28) o.ch=chars[Math.floor(Math.random()*chars.length)]; out+=`<span style="opacity:.5">${o.ch.replace('<','&lt;').replace('>','&gt;')}</span>`; } else out+=' '; }); e.innerHTML=out; f++; if(done<q.length) raf=requestAnimationFrame(step); }; step(); };
  e.addEventListener('pointerenter',()=>go(phrases[idx])); e.addEventListener('focus',()=>go(phrases[idx])); s.add(btn(Tx(1408),()=>{ idx=(idx+1)%phrases.length; go(phrases[idx]); },'primary')); go(phrases[0]);
};

DEMOS['gradient-text'] = root => {
  const s = shell(root, Tx(1409));
  let ang=90;
  s.body.innerHTML = pairHTML(Tx(1410), Tx(1411), side=>`<div class="gt-${side}" style="padding:14px;border-radius:var(--r);background:#fff"><div class="gt-big" style="font:800 34px/1.1 var(--sans);background-clip:text;-webkit-background-clip:text;color:transparent;-webkit-text-fill-color:transparent">Design<br>Vocabulary</div><div class="gt-sm" style="font:600 12px var(--sans);margin-top:6px;background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent"${Tx(1412)}`);
  const apply=()=>{ const strong=`linear-gradient(${ang}deg,#4338ca,#be185d)`, weak=`linear-gradient(${ang}deg,#fde68a,#fbcfe8)`; $$('.gt-good .gt-big,.gt-good .gt-sm',s.body).forEach(e=>e.style.backgroundImage=strong); $$('.gt-bad .gt-big,.gt-bad .gt-sm',s.body).forEach(e=>e.style.backgroundImage=weak); };
  s.add(rg(Tx(1413),0,360,5,90,v=>{ang=v;apply();},v=>v+'°'));
};

DEMOS['text-reveal'] = root => {
  const s = shell(root, Tx(1414));
  const lines=[Tx(1415),Tx(1416),Tx(1417)];
  s.body.innerHTML = pairHTML(Tx(1418), Tx(1419), side=>`<div class="tr-${side}" style="font:800 20px/1.35 var(--sans);padding:6px">${lines.map(l=>`<div class="${side==='good'?'tr-m':'tr-f'}" style="${side==='good'?'overflow:hidden':''}"><div class="tr-l">${l}</div></div>`).join('')}</div>`);
  const run=()=>{ if(RM) return; $$('.tr-bad .tr-l',s.body).forEach(e=>e.animate([{opacity:0},{opacity:1}],{duration:600,fill:'backwards'})); $$('.tr-good .tr-l',s.body).forEach((e,i)=>e.animate([{transform:'translateY(105%)'},{transform:'none'}],{duration:650,delay:i*110,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})); };
  s.add(btn(Tx(1420),run,'primary')); run();
};

DEMOS['text-marquee'] = root => {
  const s = shell(root, Tx(1421));
  let dur=14;
  s.body.innerHTML = pairHTML(Tx(1422), Tx(1423), side=>`<div class="v2-marq ${side==='good'?'hoverpause':''}" ${side==='bad'?'style="--dur:5s"':''}><span class="v2-marq-in"><span>Design Vocabulary · Motion · Layout · Typography · Accessibility ·</span><span aria-hidden="true">Design Vocabulary · Motion · Layout · Typography · Accessibility ·</span></span></div>${side==='good'?Tx(1424):''}`);
  const g=$$('.v2-marq',s.body)[1]; const tb=$('.tm-b',s.body); let paused=false; if(RM){ g.classList.add('paused'); paused=true; tb.textContent=Tx(1425); } tb.onclick=()=>{ paused=!paused; g.classList.toggle('paused',paused); g.classList.toggle('play',!paused); tb.textContent=paused?Tx(1426):Tx(1427); tb.setAttribute('aria-pressed',paused); };
  $$('.v2-marq-in',s.body).forEach(e=>{ if(RM && e.closest('.v2-marq').classList.contains('hoverpause')) e.style.animationDuration='14s'; }); s.add(rg(Tx(1428),6,30,1,14,v=>{ g.style.setProperty('--dur',v+'s'); },v=>v+Tx(1429)));
};

DEMOS['count-up-animation'] = root => {
  const s = shell(root, Tx(1430));
  let dur=1500; const target=12480;
  s.body.innerHTML = pairHTML(Tx(1431), Tx(1432), side=>`<div class="cu-${side} v2-center" style="height:96px;background:var(--surface);border-radius:var(--r);font:800 34px var(--sans);font-variant-numeric:${side==='good'?'tabular-nums':'proportional-nums'}">0</div><div class="small" style="text-align:center;margin-top:4px"${Tx(1433)}`);
  const run=()=>{ const t0=performance.now(); const step=now=>{ const k=Math.min(1,(now-t0)/(RM?1:dur)); $('.cu-bad',s.body).textContent=Math.round(target*k).toLocaleString(LOCALE()); $('.cu-good',s.body).textContent=Math.round(target*(1-Math.pow(1-k,3))).toLocaleString(LOCALE()); if(k<1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  s.add(btn(Tx(1434),run,'primary')); s.add(rg(Tx(1435),300,4000,100,1500,v=>{dur=v;},v=>v+'ms')); run();
};

DEMOS['variable-font-animation'] = root => {
  const s = shell(root, Tx(1436));
  let w=400; s.body.innerHTML = `<div class="v2-center" style="height:100px;background:var(--surface);border-radius:var(--r)"><div class="vf" style="font-family:system-ui,sans-serif;font-size:44px;font-variation-settings:'wght' 400;white-space:nowrap">Variable</div></div><p class="readout vf-ro"></p>`;
  const e=$('.vf',s.body), ro=$('.vf-ro',s.body); const set=v=>{ w=v; e.style.fontVariationSettings=`'wght' ${v}`; e.style.fontWeight=v; ro.innerHTML=`${Tx(1437,Math.round(v),Math.round(e.getBoundingClientRect().width))}`; };
  const sl=rg(Tx(1438),100,900,10,400,v=>set(v),v=>v); s.add(sl);
  e.style.fontWeight=100; const w1=e.getBoundingClientRect().width; e.style.fontWeight=150; const w2=e.getBoundingClientRect().width; e.style.fontWeight=400; const diag = (w2!==w1) ? Tx(1439) : Tx(1440);
  const dg=h(`<span class="small">${diag}</span>`); s.bar.appendChild(dg);
  let t=0; const loop=makeLoop(root,dt=>{ t+=dt; const v=500+Math.sin(t*2.5)*400; $('input',sl).value=v; $('b',sl).textContent=Math.round(v); set(v); },{auto:false}); s.add(playBtn(loop));
};

DEMOS['text-stroke'] = root => {
  const s = shell(root, Tx(1441));
  let sw=2;
  s.body.innerHTML = pairHTML(Tx(1442), 'paint-order: stroke fill', side=>`<div class="tk-${side}" style="background:linear-gradient(135deg,#fde68a,#f9a8d4);padding:10px;border-radius:var(--r);text-align:center"><div class="tk-big" style="font:900 52px/1 var(--sans);color:${side==='bad'?'transparent':'#fff'}">STROKE</div><div class="tk-sm" style="font:700 12px var(--sans);margin-top:6px;color:${side==='bad'?'transparent':'#fff'}"${Tx(1443)}`);
  const apply=()=>{ $$('.tk-bad .tk-big,.tk-bad .tk-sm',s.body).forEach(e=>{ e.style.webkitTextStroke=`${sw}px #111`; }); $$('.tk-good .tk-big,.tk-good .tk-sm',s.body).forEach(e=>{ e.style.webkitTextStroke=`${sw*2}px #111`; e.style.paintOrder='stroke fill'; }); };
  s.add(rg(Tx(1444),0,6,0.5,2,v=>{sw=v;apply();},v=>v+'px'));
};

DEMOS['glitch-effect'] = root => {
  const s = shell(root, Tx(1445));
  s.body.innerHTML = `<div class="v2-center" style="height:120px;background:#0b0b10;border-radius:var(--r)"><div class="v2-glitch" style="color:#fff" role="img" aria-label="404 ERROR"><span class="gx">404 ERROR</span><i class="gr" style="color:#ff2a6d" aria-hidden="true">404 ERROR</i><i class="gb" style="color:#05d9e8" aria-hidden="true">404 ERROR</i></div></div>`;
  const gx=$('.v2-glitch',s.body), gr=$('.gr',gx), gb=$('.gb',gx); const set=a=>{ gr.style.transform=`translate(${a}px,${-a/3}px)`; gb.style.transform=`translate(${-a}px,${a/3}px)`; const c=a?`inset(${Math.random()*70}% 0 ${Math.random()*20}% 0)`:'none'; gr.style.clipPath=c; gb.style.clipPath=a?`inset(${Math.random()*50}% 0 ${Math.random()*40}% 0)`:'none'; };
  set(0); let busy=false; const fire=()=>{ if(busy) return; busy=true; if(RM){ set(4); setTimeout(()=>{set(0);busy=false;},150); return; } let n=0; const id=setInterval(()=>{ set(n%2?(Math.random()*10-5):(Math.random()*10-5)); if(++n>10){ clearInterval(id); set(0); busy=false; } },45); };
  s.add(btn(Tx(1446),fire,'primary')); let rep=0; s.add(chk(Tx(1447),false,v=>{ clearInterval(rep); if(v) rep=setInterval(fire,700); })); gx.addEventListener('pointerenter',fire);
};
