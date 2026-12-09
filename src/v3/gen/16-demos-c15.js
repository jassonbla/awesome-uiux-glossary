// ---------- c15 lighting & texture ----------
DEMOS['glow-effect'] = root => {
  const s = shell(root, Tx(1168));
  let col='#22d3ee', spread=18, bgDark=true;
  s.body.innerHTML = `<div class="ge v2-center" style="gap:18px;padding:30px;border-radius:var(--r);background:#0b0b10"><button class="gb1" style="padding:10px 20px;border-radius:var(--r);border:1px solid;background:transparent;color:#fff;font:600 14px var(--sans)">Glow</button><div class="gb2" style="width:46px;height:46px;border-radius:50%;background:#111"></div><div class="gb3" style="font:700 26px var(--sans);color:#fff">NEON</div></div>`;
  const ge = $('.ge', s.body);
  const apply = () => { ge.style.background = bgDark ? '#0b0b10' : '#f4f4f5'; const fg = bgDark ? '#fff' : '#111'; $('.gb1',ge).style.cssText += `;color:${fg};border-color:${col};box-shadow:0 0 ${spread}px ${spread/4}px ${col}, inset 0 0 ${spread/2}px ${col}55`; $('.gb2',ge).style.background = col; $('.gb2',ge).style.boxShadow = `0 0 ${spread}px ${spread/3}px ${col}`; $('.gb3',ge).style.color = fg; $('.gb3',ge).style.textShadow = `0 0 ${spread/2}px ${col}, 0 0 ${spread}px ${col}`; };
  s.add(swatches([[Tx(1169),'#22d3ee'],[Tx(1170),'#f472b6'],[Tx(1171),'#a3e635'],[Tx(1172),'#a78bfa']],0,(i,c)=>{col=c;apply();},Tx(1173))); s.add(rg(Tx(1174),0,40,1,18,v=>{spread=v;apply();},v=>v+'px')); s.add(seg([[true,Tx(1175)],[false,Tx(1176)]],true,v=>{bgDark=v;apply();},Tx(1177)));
};

DEMOS['inner-shadow'] = root => {
  const s = shell(root, Tx(1178));
  let depth=3;
  s.body.innerHTML = pairHTML(Tx(1179), Tx(1180), side => `<input class="is-${side} field" placeholder="${Tx(1181)}" style="border:0"><div class="row" style="margin-top:10px"><button class="is-${side} btn" style="border:0"${Tx(1182)}`);
  const apply = () => $$('.is-bad', s.body).forEach(e => e.style.boxShadow = `0 ${depth}px ${depth*2}px rgba(0,0,0,.25)`) || $$('.is-good', s.body).forEach(e => e.style.boxShadow = e.dataset.on ? `inset 0 ${depth+1}px ${depth*3}px rgba(0,0,0,.35)` : `inset 0 ${depth}px ${depth*2}px rgba(0,0,0,.22)`);
  const apply2 = () => { $$('.is-bad', s.body).forEach(e => e.style.boxShadow = `0 ${depth}px ${depth*2}px rgba(0,0,0,.25)`); $$('.is-good', s.body).forEach(e => e.style.boxShadow = e.dataset.on ? `inset 0 ${depth+1}px ${depth*3}px rgba(0,0,0,.35)` : `inset 0 ${depth}px ${depth*2}px rgba(0,0,0,.22)`); };
  $$('button.is-good,button.is-bad', s.body).forEach(b => b.onclick = () => { b.dataset.on = b.dataset.on ? '' : '1'; apply2(); });
  s.add(rg(Tx(1183), 1, 8, 1, 3, v => { depth=v; apply2(); }, v=>v+'px'));
};

DEMOS['layered-shadows'] = root => {
  const s = shell(root, Tx(1184));
  let n=4; const sizes=[['0 1px 1px','0 2px 2px','0 4px 4px','0 8px 8px','0 16px 16px','0 32px 32px']];
  s.body.innerHTML = pairHTML(Tx(1185), Tx(1186), side => `<div class="v2-center" style="background:#f4f4f5;border-radius:var(--r);padding:26px"><div class="ls-${side}" style="width:110px;height:70px;border-radius:var(--r);background:#fff"></div></div><code class="ls-c small" style="display:block;margin-top:6px;white-space:pre-wrap;word-break:break-all"></code>`);
  const apply = () => { const lay = Array.from({length:n}, (_,i) => `0 ${2**i}px ${2**i}px rgba(0,0,0,${(0.12).toFixed(2)})`).join(', '); const single_ = `0 ${2**(n)}px ${2**(n)}px rgba(0,0,0,.2)`; $('.ls-bad',s.body).style.boxShadow = single_; $('.ls-good',s.body).style.boxShadow = lay; $$('.ls-c',s.body)[0].textContent = single_; $$('.ls-c',s.body)[1].textContent = lay; };
  s.add(rg(Tx(1187), 1, 6, 1, 4, v => { n=v; apply(); }));
};

DEMOS['ambient-shadow'] = root => {
  const s = shell(root, Tx(1188));
  let el=8, amb=true, key=true;
  s.add(chk(Tx(1189), true, v => { amb=v; apply(); })); s.add(chk(Tx(1190), true, v => { key=v; apply(); })); s.add(rg(Tx(1191), 1, 24, 1, 8, v => { el=v; apply(); }, v=>v+'dp'));
  s.body.innerHTML = `<div class="v2-center" style="background:#f4f4f5;border-radius:var(--r);padding:34px"><div class="am" style="width:130px;height:84px;border-radius:var(--r);background:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;color:#555"${Tx(1192)}"am-c small" style="display:block;margin-top:6px;white-space:pre-wrap;word-break:break-all"></code>`;
  function apply(){ const parts=[]; if(amb) parts.push(`0 0 ${el*3}px ${el/2}px rgba(0,0,0,${Math.max(.05,.16-el*.004).toFixed(2)})`); if(key) parts.push(`${el*.4}px ${el*.9}px ${el*1.2}px rgba(0,0,0,${Math.max(.08,.28-el*.006).toFixed(2)})`); const v=parts.join(', ')||'none'; const e=$('.am',s.body); if(e){ e.style.boxShadow=v; $('.am-c',s.body).textContent='box-shadow: '+v; } }
  apply();
};

DEMOS['backdrop-blur'] = root => {
  const s = shell(root, Tx(1193));
  s.body.innerHTML = pairHTML(Tx(1194), 'backdrop-filter: blur', side => `<div class="v2-box bb-${side}" style="height:190px"><div class="bb-bar" style="position:sticky;top:0;z-index:2;padding:10px 12px;font-weight:700;font-size:13px"${Tx(1195)}${Array.from({length:14},(_,i)=>`<div style="padding:10px 12px;font-size:13px;background:${['#fecaca','#fde68a','#bbf7d0','#bfdbfe'][i%4]};color:#111"${Tx(1196,i+1)}`).join('')}</div>`);
  const b=$('.bb-bad .bb-bar',s.body), g=$('.bb-good .bb-bar',s.body); b.style.background='rgba(255,255,255,.6)'; b.style.color='#111'; g.style.background='rgba(255,255,255,.55)'; g.style.color='#111'; g.style.backdropFilter='blur(12px) saturate(1.5)'; g.style.webkitBackdropFilter=g.style.backdropFilter; g.style.borderBottom='1px solid rgba(0,0,0,.08)';
  $$('.v2-box',s.body).forEach(x=>x.scrollTop=40);
};

DEMOS['spotlight-effect'] = root => {
  const s = shell(root, Tx(1197));
  let rad=90;
  s.body.innerHTML = `<div class="v2-spot"><div class="v2-grid-dots">${Array.from({length:24},(_,i)=>`<span>${[Tx(1198),Tx(1199),Tx(1200),Tx(1201),Tx(1202),Tx(1203)][i%6]}</span>`).join('')}</div><div class="sp-mask" style="position:absolute;inset:0;pointer-events:none"></div></div>`;
  const st=$('.v2-spot',s.body), m=$('.sp-mask',s.body); let x=120,y=60;
  const paint = () => { m.style.background = `radial-gradient(circle ${rad}px at ${x}px ${y}px, transparent 0, rgba(11,11,16,.94) 100%)`; $$('.v2-grid-dots span',st).forEach(c => { const r=c.getBoundingClientRect(), b=st.getBoundingClientRect(); const d=Math.hypot(r.left-b.left+r.width/2-x, r.top-b.top+r.height/2-y); const k=Math.max(0,1-d/rad); c.style.background=`rgba(99,102,241,${.15+k*.7})`; c.style.color=k>.2?'#fff':'#888'; }); };
  st.style.touchAction='none'; st.addEventListener('pointermove', e => { const r=st.getBoundingClientRect(); x=e.clientX-r.left; y=e.clientY-r.top; paint(); }); st.addEventListener('pointerdown', e => { const r=st.getBoundingClientRect(); x=e.clientX-r.left; y=e.clientY-r.top; paint(); });
  s.add(rg(Tx(1204),40,200,5,90,v=>{rad=v;paint();},v=>v+'px'));
};

DEMOS['gradient-border'] = root => {
  const s = shell(root, Tx(1205));
  s.body.innerHTML = pairHTML(Tx(1206), Tx(1207), side => side==='bad' ? `<div class="gb-b" style="border:2px solid;border-image:linear-gradient(90deg,#8b5cf6,#06b6d4,#f472b6) 1;border-radius:var(--r);padding:14px;font-size:13px"${Tx(1208)}` : `<div class="v2-gb"${Tx(1209)}"small"${Tx(1210)}`);
  s.add(rg(Tx(1211),0,360,5,90,v=>{ $('.v2-gb',s.body).style.setProperty('--ang',v+'deg'); $('.gb-b',s.body).style.borderImage=`linear-gradient(${v}deg,#8b5cf6,#06b6d4,#f472b6) 1`; },v=>v+'°'));
};

DEMOS['specular-highlight'] = root => {
  const s = shell(root, Tx(1212));
  s.body.innerHTML = pairHTML(Tx(1213), Tx(1214), side => `<div class="sh-st v2-center" style="height:160px;background:#e5e7eb;border-radius:var(--r);touch-action:none"><div class="sh-${side}" style="width:100px;height:100px;border-radius:50%;background:#3b82f6"></div></div>`);
  const g=$('.sh-good',s.body), st=$$('.sh-st',s.body)[1]; const set=(px,py)=>{ g.style.background=`radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,.95) 0, rgba(255,255,255,.55) 8%, rgba(255,255,255,0) 22%), radial-gradient(circle at ${px}% ${py}%, #60a5fa 0, #2563eb 55%, #1e3a8a 100%)`; g.style.boxShadow='0 14px 20px rgba(0,0,0,.28), inset -8px -10px 18px rgba(0,0,40,.35)'; };
  set(32,26); const mv = e => { const r=g.getBoundingClientRect(); set(clamp((e.clientX-r.left)/r.width*100,8,92), clamp((e.clientY-r.top)/r.height*100,8,92)); }; st.addEventListener('pointermove', mv); st.addEventListener('pointerdown', mv);
};

DEMOS['chromatic-aberration'] = root => {
  const s = shell(root, Tx(1215));
  let amt=2;
  s.body.innerHTML = `<div class="v2-center" style="background:#0b0b10;border-radius:var(--r);height:130px"><div class="ca" style="font:800 44px var(--sans);color:#fff;letter-spacing:.02em;cursor:default" tabindex="0">ABERRATION</div></div><p class="small" style="margin:8px 0 0"${Tx(1216)}`;
  const ca=$('.ca',s.body); const paint=(a)=>{ ca.style.textShadow=`${-a}px 0 rgba(255,0,60,.85), ${a}px 0 rgba(0,200,255,.85)`; };
  ca.addEventListener('pointerenter',()=>paint(amt*2+3)); ca.addEventListener('pointerleave',()=>paint(amt)); ca.addEventListener('focus',()=>paint(amt*2+3)); ca.addEventListener('blur',()=>paint(amt));
  s.add(rg(Tx(1217),0,10,0.5,2,v=>{amt=v;paint(v);},v=>v+'px'));
};

DEMOS['liquid-glass'] = root => {
  const s = shell(root, Tx(1218));
  let mode='liquid'; const W=520, Hh=210; const {c,ctx}=makeCanvas(W,Hh); c.style.cursor='grab'; s.body.appendChild(c);
  const bg=document.createElement('canvas'); bg.width=W; bg.height=Hh; const b=bg.getContext('2d'); b.fillStyle='#0f172a'; b.fillRect(0,0,W,Hh); const gg=b.createLinearGradient(0,0,W,Hh); gg.addColorStop(0,'#6366f1'); gg.addColorStop(.5,'#ec4899'); gg.addColorStop(1,'#f59e0b'); b.fillStyle=gg; b.globalAlpha=.9; b.fillRect(0,60,W,90); b.globalAlpha=1; b.fillStyle='#fff'; b.font='700 34px system-ui, sans-serif'; b.fillText('Liquid Glass bends what is behind it', 20, 112); b.font='14px system-ui'; for(let i=0;i<9;i++) b.fillText('line '+(i+1)+' — the quick brown fox jumps over the lazy dog', 20, 22+i*0+ (i<2? i*14: 160+(i-2)*14));
  let lx=W*0.5, ly=Hh*0.5, drag=false, R=58;
  const draw=()=>{ ctx.clearRect(0,0,W,Hh); ctx.drawImage(bg,0,0); ctx.save(); ctx.beginPath(); ctx.roundRect?ctx.roundRect(lx-R*1.5,ly-R*.8,R*3,R*1.6,R*.8):ctx.arc(lx,ly,R,0,7); ctx.clip();
    if(mode==='frost'){ ctx.filter='blur(7px)'; ctx.drawImage(bg,0,0); ctx.filter='none'; }
    else { // refraction: magnify center, compress edges
      const k=1.55; const sw=R*3, shh=R*1.6; ctx.drawImage(bg, lx-sw/2/k, ly-shh/2/k, sw/k, shh/k, lx-sw/2, ly-shh/2, sw, shh);
      ctx.globalCompositeOperation='source-over'; const eg=ctx.createRadialGradient(lx,ly,R*.7,lx,ly,R*1.7); eg.addColorStop(0,'rgba(255,255,255,0)'); eg.addColorStop(1,'rgba(255,255,255,.25)'); ctx.fillStyle=eg; ctx.fillRect(lx-R*2,ly-R,R*4,R*2); }
    ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fillRect(lx-R*2,ly-R,R*4,R*2); ctx.restore();
    ctx.lineWidth=1.5; ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.beginPath(); ctx.roundRect?ctx.roundRect(lx-R*1.5,ly-R*.8,R*3,R*1.6,R*.8):ctx.arc(lx,ly,R,0,7); ctx.stroke();
    // specular highlight: an inset stroke that follows the pill contour (clipped to the pill), brightest at the top and fading toward the sides/bottom
    ctx.save(); ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(lx-R*1.5,ly-R*.8,R*3,R*1.6,R*.8); else ctx.arc(lx,ly,R,0,7); ctx.clip();
    const hg=ctx.createLinearGradient(0,ly-R*.8,0,ly-R*.05); hg.addColorStop(0,'rgba(255,255,255,.6)'); hg.addColorStop(1,'rgba(255,255,255,0)');
    ctx.lineWidth=3; ctx.strokeStyle=hg; ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(lx-R*1.5+3.5,ly-R*.8+3.5,R*3-7,R*1.6-7,R*.8-3.5); else ctx.arc(lx,ly,R-3.5,0,7); ctx.stroke(); ctx.restore(); };
  c.addEventListener('pointerdown',e=>{ drag=true; c.setPointerCapture(e.pointerId); c.style.cursor='grabbing'; mv(e); }); const mv=e=>{ if(!drag) return; const p=localPoint(e,c); lx=clamp(p.x/p.w*W,R*1.5,W-R*1.5); ly=clamp(p.y/p.h*Hh,R*.8,Hh-R*.8); draw(); }; c.addEventListener('pointermove',mv); c.addEventListener('pointerup',()=>{drag=false;c.style.cursor='grab';}); c.addEventListener('pointercancel',()=>{drag=false;});
  s.add(seg([['frost',Tx(1219)],['liquid',Tx(1220)]],'liquid',v=>{mode=v;draw();},Tx(1221))); draw();
};
