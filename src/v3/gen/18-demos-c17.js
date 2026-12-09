// ---------- c17 mouse interactions ----------
DEMOS['magnetic-button'] = root => {
  const s = shell(root, Tx(1284));
  let k=.35, R=90;
  s.body.innerHTML = pairHTML(Tx(1285), Tx(1286), side => `<div class="mb-st v2-center" data-side="${side}" style="height:130px;background:var(--surface);border-radius:var(--r)"><button class="btn primary mb-${side}" style="padding:12px 22px"${Tx(1287)}`);
  $$('.mb-st', s.body).forEach(st => { if(st.dataset.side!=='good') return; const b=$('button',st); st.addEventListener('pointermove', e => { if(e.pointerType==='touch') return; const r=b.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2; const dx=e.clientX-cx, dy=e.clientY-cy; const d=Math.hypot(dx,dy); if(d<R){ b.style.transition='transform .1s'; b.style.transform=`translate(${dx*k}px,${dy*k}px)`; } else { b.style.transform=''; b.style.transition='transform .35s cubic-bezier(.2,1.4,.4,1)'; } }); st.addEventListener('pointerleave', () => { b.style.transition='transform .35s cubic-bezier(.2,1.4,.4,1)'; b.style.transform=''; }); });
  s.add(rg(Tx(1288),0,.7,.05,.35,v=>{k=v;},v=>v.toFixed(2))); s.add(rg(Tx(1289),30,160,5,90,v=>{R=v;},v=>v+'px'));
};

DEMOS['3d-tilt'] = root => {
  const s = shell(root, Tx(1290));
  let mx=14, glare=true;
  s.body.innerHTML = `<div class="v2-tilt-wrap" style="max-width:300px;margin:0 auto"><div class="v2-tilt" style="touch-action:none"><span>3D Tilt</span><i class="gl" style="position:absolute;inset:0;pointer-events:none"></i></div></div>`;
  const c=$('.v2-tilt',s.body), g=$('.gl',s.body); const reset=()=>{ c.style.transform='rotateX(0) rotateY(0)'; g.style.background=''; };
  const mv=e=>{ const r=c.getBoundingClientRect(); const px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height; c.style.transition='transform .08s'; c.style.transform=`rotateX(${(.5-py)*mx*2}deg) rotateY(${(px-.5)*mx*2}deg)`; g.style.background = glare ? `radial-gradient(circle at ${px*100}% ${py*100}%, rgba(255,255,255,.45), transparent 55%)` : ''; };
  c.addEventListener('pointermove',mv); c.addEventListener('pointerdown',mv); c.addEventListener('pointerleave',()=>{ c.style.transition='transform .4s'; reset(); }); c.addEventListener('pointerup',e=>{ if(e.pointerType==='touch'){ c.style.transition='transform .4s'; reset(); } });
  s.add(rg(Tx(1291),0,30,1,14,v=>{mx=v;},v=>v+'°')); s.add(chk(Tx(1292),true,v=>{glare=v;}));
};

DEMOS['hover-reveal'] = root => {
  const s = shell(root, Tx(1293));
  s.body.innerHTML = pairHTML(Tx(1294), Tx(1295), side => `<div class="hr-${side}" style="border:1px solid var(--line);border-radius:var(--r);padding:12px;display:flex;justify-content:space-between;align-items:center;font-size:13.5px"${Tx(1296)}"btn sm hr-b" style="opacity:0"${Tx(1297)}"readout"></div>`);
  const touch = matchMedia('(hover: none)').matches;
  $$('.hr-bad,.hr-good', s.body).forEach(c => { const good=c.classList.contains('hr-good'), b=$('.hr-b',c), ro=c.nextElementSibling;
    const show=(v,why)=>{ b.style.opacity=v?1:0; ro.textContent = v ? `${Tx(1298,why)}` : Tx(1299); };
    c.addEventListener('pointerenter',e=>{ if(e.pointerType==='mouse') show(true,Tx(1300)); }); c.addEventListener('pointerleave',()=>{ if(!c.contains(document.activeElement)) show(false); });
    if(good){ c.addEventListener('focusin',()=>show(true,Tx(1301))); c.addEventListener('focusout',()=>show(false)); if(touch||true){ const m=matchMedia('(hover: none)'); if(m.matches) show(true,Tx(1302)); } }
    b.addEventListener('click',()=>toast(c.parentNode,Tx(1303))); });
};

DEMOS['hover-lift'] = root => {
  const s = shell(root, Tx(1304));
  let lift=6;
  s.body.innerHTML = pairHTML(Tx(1305), Tx(1306), side => `<div class="v2-lift ${side==='good'?'on':''}" tabindex="0" style="${side==='good'?'':'cursor:default'}"${Tx(1307)}"small"${Tx(1308)}`);
  const apply=()=>{ const st=$('#hl-st'); st.textContent=`.v2-lift.on:hover,.v2-lift.on:focus-visible{transform:translateY(-${lift}px)!important;box-shadow:0 ${lift*2+4}px ${lift*4}px rgba(0,0,0,.2)!important}`; };
  let st=document.getElementById('hl-st'); if(!st){ st=document.createElement('style'); st.id='hl-st'; document.head.appendChild(st); } s.add(rg(Tx(1309),0,16,1,6,v=>{lift=v;apply();},v=>v+'px')); apply();
};

DEMOS['cursor-trail'] = root => {
  const s = shell(root, Tx(1310));
  let len=40; const W=560,Hh=200; const {c,ctx}=makeCanvas(W,Hh); c.style.cursor='crosshair'; s.body.appendChild(c); const pts=[]; let last=performance.now(), idle=true, t=0;
  c.addEventListener('pointermove',e=>{ const p=localPoint(e,c); pts.push({x:p.x/p.w*W,y:p.y/p.h*Hh}); idle=false; last=performance.now(); });
  const loop=makeLoop(root,dt=>{ t+=dt; if(performance.now()-last>1500){ idle=true; } if(idle){ pts.push({x:W/2+Math.sin(t*1.7)*220,y:Hh/2+Math.sin(t*2.9)*70}); } while(pts.length>len) pts.shift(); ctx.fillStyle=css('--surface'); ctx.fillRect(0,0,W,Hh); for(let i=1;i<pts.length;i++){ const k=i/pts.length; ctx.strokeStyle=`rgba(99,102,241,${k})`; ctx.lineWidth=1+k*9; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(pts[i-1].x,pts[i-1].y); ctx.lineTo(pts[i].x,pts[i].y); ctx.stroke(); } });
  s.add(playBtn(loop)); s.add(rg(Tx(1311),5,100,1,40,v=>{len=v;},v=>v));
};

DEMOS['custom-cursor'] = root => {
  const s = shell(root, Tx(1312));
  let sp=.35;
  s.body.innerHTML = pairHTML(Tx(1313), Tx(1314), side => `<div class="cc-st" data-side="${side}" style="height:150px;background:var(--surface);border-radius:var(--r);position:relative;overflow:hidden;${side==='good'?'cursor:none':''}"><div class="v2-center" style="height:100%;gap:10px"><button class="btn"${Tx(1315)}"btn"${Tx(1316)}${side==='good'?'<div class="cc-dot" style="position:absolute;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border:2px solid var(--fg);border-radius:50%;pointer-events:none;opacity:0;transition:width .15s,height .15s,margin .15s,background .15s"></div>':''}</div>`);
  const st=$('.cc-st[data-side=good]',s.body), dot=$('.cc-dot',s.body); let tx=0,ty=0,x=0,y=0,on=false,big=false;
  st.addEventListener('pointermove',e=>{ const r=st.getBoundingClientRect(); tx=e.clientX-r.left; ty=e.clientY-r.top; if(!on){ on=true; x=tx; y=ty; dot.style.opacity=1; } const b=!!e.target.closest('button'); if(b!==big){ big=b; const z=b?44:18; dot.style.width=dot.style.height=z+'px'; dot.style.margin=`-${z/2}px 0 0 -${z/2}px`; dot.style.background=b?'color-mix(in srgb,var(--fg) 15%,transparent)':'transparent'; } }); st.addEventListener('pointerleave',()=>{ on=false; dot.style.opacity=0; });
  const loop=makeLoop(root,()=>{ x+=(tx-x)*sp; y+=(ty-y)*sp; dot.style.transform=`translate(${x}px,${y}px)`; },{auto:true}); s.add(rg(Tx(1317),.05,1,.05,.35,v=>{sp=v;},v=>v.toFixed(2)));
};

DEMOS['image-magnifier'] = root => {
  const s = shell(root, Tx(1318));
  let z=2.5; const W=520,Hh=230; const src=document.createElement('canvas'); src.width=W*2; src.height=Hh*2; const sc=src.getContext('2d'); sc.scale(2,2); drawScene(sc,W,Hh); for(let i=0;i<40;i++){ sc.fillStyle='rgba(255,255,255,.7)'; sc.fillRect((i*37)%W,(i*53)%Hh,2,2); }
  const {c,ctx}=makeCanvas(W,Hh); c.style.cursor='none'; s.body.appendChild(c); let mx=-1,my=-1; const R=54;
  const draw=()=>{ ctx.drawImage(src,0,0,W,Hh); if(mx<0) return; ctx.save(); ctx.beginPath(); ctx.arc(mx,my,R,0,7); ctx.clip(); ctx.drawImage(src,(mx-R/z)*2,(my-R/z)*2,(R*2/z)*2,(R*2/z)*2,mx-R,my-R,R*2,R*2); ctx.restore(); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(mx,my,R,0,7); ctx.stroke(); ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(mx,my,R+1.5,0,7); ctx.stroke(); };
  c.addEventListener('pointermove',e=>{ const p=localPoint(e,c); mx=p.x/p.w*W; my=p.y/p.h*Hh; draw(); }); c.addEventListener('pointerleave',()=>{ mx=-1; draw(); });
  s.add(rg(Tx(1319),1.5,5,.25,2.5,v=>{z=v;draw();},v=>'×'+v)); draw();
};

DEMOS['ripple-effect'] = root => {
  const s = shell(root, Tx(1320));
  s.body.innerHTML = pairHTML(Tx(1321), Tx(1322), side => `<button class="v2-ripple-btn rp-${side}" style="${side==='bad'?'background:#3b82f6':''}"${Tx(1323)}`);
  const g=$('.rp-good',s.body); const ripple=(x,y)=>{ const r=g.getBoundingClientRect(); const d=Math.max(r.width,r.height)*2.2; const sp=document.createElement('span'); sp.className='r'; sp.style.cssText=`width:${d}px;height:${d}px;left:${x-d/2}px;top:${y-d/2}px;${RM?'animation-duration:.01s':''}`; g.appendChild(sp); setTimeout(()=>sp.remove(),650); };
  g.addEventListener('pointerdown',e=>{ const r=g.getBoundingClientRect(); ripple(e.clientX-r.left,e.clientY-r.top); }); g.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&!e.repeat) ripple(g.offsetWidth/2,g.offsetHeight/2); });
};

DEMOS['particle-trail'] = root => {
  const s = shell(root, Tx(1324));
  let cap=200, rate=3; const W=560,Hh=210; const {c,ctx}=makeCanvas(W,Hh); c.style.cursor='crosshair'; s.body.appendChild(c); const ro=h('<div class="readout"></div>'); s.body.appendChild(ro); let ps=[], mx=W/2,my=Hh/2,moving=false,t=0,idle=0;
  const emit=(x,y,n)=>{ for(let i=0;i<n&&ps.length<cap;i++){ const a=Math.random()*Math.PI*2, sp=30+Math.random()*90; ps.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,l:1,hue:Math.round(200+Math.random()*120)}); } };
  c.addEventListener('pointermove',e=>{ const p=localPoint(e,c); mx=p.x/p.w*W; my=p.y/p.h*Hh; moving=true; idle=0; emit(mx,my,rate); }); c.addEventListener('pointerdown',e=>{ const p=localPoint(e,c); emit(p.x/p.w*W,p.y/p.h*Hh,30); });
  const loop=makeLoop(root,dt=>{ t+=dt; idle+=dt; if(idle>1.5){ emit(W/2+Math.sin(t*1.5)*200,Hh/2+Math.sin(t*2.3)*60,rate); } ps.forEach(p=>{ p.vy+=240*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.l-=dt*.9; }); ps=ps.filter(p=>p.l>0); ctx.fillStyle=css('--surface'); ctx.fillRect(0,0,W,Hh); ps.forEach(p=>{ ctx.fillStyle=`hsla(${p.hue},90%,60%,${p.l})`; ctx.beginPath(); ctx.arc(p.x,p.y,1+p.l*3.5,0,7); ctx.fill(); }); ro.textContent=`${Tx(1325,ps.length,cap)}`; });
  s.add(playBtn(loop)); s.add(rg(Tx(1326),20,500,10,200,v=>{cap=v;},v=>v));
};

DEMOS['cursor-following-gradient'] = root => {
  const s = shell(root, Tx(1327));
  s.body.innerHTML = pairHTML(Tx(1328), Tx(1329), side => `<div class="cfg-${side}" style="--x:50%;--y:50%;border-radius:var(--r);padding:20px 16px;color:#fff;font:600 14px var(--sans);touch-action:none;position:relative;background:${side==='bad'?'#4338ca':'radial-gradient(circle at var(--x) var(--y), rgba(255,255,255,.45), rgba(255,255,255,0) 55%), #4338ca'}"${Tx(1330)}"small" style="color:#ddd"${Tx(1331)}`);
  const g=$('.cfg-good',s.body); const mv=e=>{ const r=g.getBoundingClientRect(); g.style.setProperty('--x',(e.clientX-r.left)+'px'); g.style.setProperty('--y',(e.clientY-r.top)+'px'); }; g.addEventListener('pointermove',mv); g.addEventListener('pointerdown',mv);
};
