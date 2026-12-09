// ---------- c14 visual styles ----------
DEMOS['bento-grid'] = root => {
  const s = shell(root, Tx(1115));
  let gap=10, rad=0;
  const names=[Tx(1116),Tx(1117),Tx(1118),Tx(1119),Tx(1120),Tx(1121)], cols=['#6366f1','#0ea5e9','#10b981','#f59e0b','#ec4899','#64748b'];
  s.body.innerHTML = pairHTML(Tx(1122), Tx(1123), side => side==='bad'
    ? `<div class="bg-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${names.map((n,i)=>`<div style="background:${cols[i]};height:70px;border-radius:var(--r);color:#fff;padding:8px;font-size:12px;font-weight:600">${n}</div>`).join('')}</div>`
    : `<div class="bg-grid" style="display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,52px);gap:10px"><div style="grid-column:1/3;grid-row:1/3;background:${cols[0]}">${names[0]}</div><div style="grid-column:3/5;grid-row:1/2;background:${cols[1]}">${names[1]}</div><div style="grid-column:3;grid-row:2/4;background:${cols[2]}">${names[2]}</div><div style="grid-column:4;grid-row:2;background:${cols[3]}">${names[3]}</div><div style="grid-column:1;grid-row:3;background:${cols[4]}">${names[4]}</div><div style="grid-column:2;grid-row:3;background:${cols[5]}">${names[5]}</div><div style="grid-column:4;grid-row:3;background:#a855f7">+</div></div>`);
  const apply = () => $$('.bg-grid', s.body).forEach(g => { g.style.gap = gap+'px'; $$('div', g).forEach(d => { d.style.borderRadius = rad+'px'; if(g.closest('[data-side=good]')){ d.style.color='#fff'; d.style.padding='8px'; d.style.fontSize='12px'; d.style.fontWeight='600'; } }); });
  s.add(rg(Tx(1124), 0, 24, 1, 10, v => { gap=v; apply(); }, v=>v+'px')); s.add(rg(Tx(1125), 0, 28, 1, 0, v => { rad=v; apply(); }, v=>v+'px'));
};

DEMOS.glassmorphism = root => {
  const s = shell(root, Tx(1126));
  let blur=14, alpha=0.18;
  s.body.innerHTML = pairHTML(Tx(1127), Tx(1128), side => `<div class="v2-stage" style="height:176px"><div class="v2-blobs"><i style="left:8%;top:10%;width:90px;height:90px;background:#f472b6"></i><i style="left:55%;top:40%;width:110px;height:110px;background:#22d3ee"></i><i style="left:30%;top:55%;width:70px;height:70px;background:#fbbf24"></i><div style="position:absolute;left:0;right:0;top:30px;color:#fff;font:700 22px/1.2 var(--sans);text-align:center;opacity:.9">BACKGROUND TEXT</div></div><div class="gl v2-card" data-side="${side}" style="position:absolute;left:14%;right:14%;top:48px;bottom:14px;color:#fff;font-weight:600"${Tx(1129)}"font-weight:400;font-size:12px;opacity:.9"${Tx(1130)}`);
  const apply = () => $$('.gl', s.body).forEach(g => { const good = g.dataset.side==='good'; g.style.background = `rgba(255,255,255,${alpha})`; g.style.backdropFilter = good ? `blur(${blur}px) saturate(1.4)` : 'none'; g.style.webkitBackdropFilter = g.style.backdropFilter; g.style.border = good ? '1px solid rgba(255,255,255,.45)' : '1px solid transparent'; g.style.boxShadow = good ? '0 8px 24px rgba(0,0,0,.2)' : 'none'; });
  s.add(rg(Tx(1131), 0, 30, 1, 14, v => { blur=v; apply(); }, v=>v+'px')); s.add(rg(Tx(1132), 0.05, 0.6, 0.01, 0.18, v => { alpha=v; apply(); }, v=>v.toFixed(2)));
};

DEMOS.neumorphism = root => {
  const s = shell(root, Tx(1133));
  let d=8;
  s.body.innerHTML = pairHTML(Tx(1134), Tx(1135), side => side==='bad'
    ? `<div class="nm-bg" style="background:#e0e5ec;border-radius:12px;padding:22px;display:flex;gap:16px;justify-content:center">${['♥','★','⚙'].map(x=>`<button class="nm" aria-label="${x}" style="width:56px;height:56px;border-radius:50%;border:0;background:#e0e5ec;color:#7b8794;font-size:20px;cursor:pointer">${x}</button>`).join('')}</div><div class="small" style="margin-top:6px"${Tx(1136)}"nm-c"></b></div>`
    : `<div style="background:#e0e5ec;border-radius:12px;padding:22px;display:flex;gap:16px;justify-content:center">${['♥','★','⚙'].map(x=>`<button aria-label="${x}" style="width:56px;height:56px;border-radius:50%;border:2px solid #334155;background:#fff;color:#111;font-size:20px;cursor:pointer">${x}</button>`).join('')}</div><div class="small" style="margin-top:6px"${Tx(1137)}`);
  const lum = c => { const f = v => { v/=255; return v<=.03928? v/12.92 : Math.pow((v+.055)/1.055,2.4); }; return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]); };
  const cr = (a,b) => { const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p); return ((x+.05)/(y+.05)); };
  $('.nm-c', s.body).textContent = cr([123,135,148],[224,229,236]).toFixed(2)+Tx(1138);
  const apply = () => $$('.nm', s.body).forEach(b => { b.style.boxShadow = b.dataset.p ? `inset ${d}px ${d}px ${d*2}px #a3b1c6, inset -${d}px -${d}px ${d*2}px #fff` : `${d}px ${d}px ${d*2}px #a3b1c6, -${d}px -${d}px ${d*2}px #fff`; });
  $$('.nm', s.body).forEach(b => { b.onclick = () => { b.dataset.p = b.dataset.p ? '' : '1'; apply(); }; }); s.add(rg(Tx(1139), 2, 16, 1, 8, v => { d=v; apply(); }, v=>v+'px'));
};

DEMOS.claymorphism = root => {
  const s = shell(root, Tx(1140));
  let puff = 14;
  s.body.innerHTML = pairHTML(Tx(1141), Tx(1142), side => `<div style="background:#fdf2f8;border-radius:12px;padding:16px;display:flex;gap:12px;justify-content:center">${['#a78bfa','#fb923c','#34d399'].map(c=>`<div class="${side==='good'?'cl':''}" style="width:62px;height:62px;border-radius:${side==='good'?24:8}px;background:${c}"></div>`).join('')}</div>`);
  const apply = () => $$('.cl', s.body).forEach(c => { c.style.boxShadow = `0 ${puff*.7}px ${puff*1.6}px rgba(0,0,0,.22), inset ${puff*.5}px ${puff*.5}px ${puff}px rgba(255,255,255,.55), inset -${puff*.5}px -${puff*.5}px ${puff}px rgba(0,0,0,.18)`; });
  s.add(rg(Tx(1143), 0, 24, 1, 14, v => { puff=v; apply(); }, v=>v+'px'));
};

DEMOS.neobrutalism = root => {
  const s = shell(root, Tx(1144));
  let bw=3, off=5;
  s.body.innerHTML = `<div style="background:#fef08a;border-radius:var(--r);padding:20px;display:flex;gap:14px;flex-wrap:wrap;align-items:center"><button class="nb" style="background:#fb7185"${Tx(1145)}"nb" style="background:#fff"${Tx(1146)}"nb-card" style="background:#a5f3fc;color:#000;padding:10px 14px;font-weight:700;font-size:13px"${Tx(1147)}`;
  const apply = () => $$('.nb,.nb-card', s.body).forEach(b => { b.style.border = `${bw}px solid #000`; b.style.boxShadow = `${off}px ${off}px 0 #000`; b.style.borderRadius='0'; b.style.color='#000'; b.style.font='700 14px var(--sans)'; b.style.padding = b.classList.contains('nb')?'10px 18px':'10px 14px'; b.style.cursor = b.classList.contains('nb')?'pointer':'default'; b.style.transform=''; b.style.transition='transform .08s, box-shadow .08s'; });
  $$('.nb', s.body).forEach(b => { const dn = () => { b.style.transform=`translate(${off-1}px,${off-1}px)`; b.style.boxShadow=`1px 1px 0 #000`; }; const up = () => { b.style.transform=''; b.style.boxShadow=`${off}px ${off}px 0 #000`; }; b.addEventListener('pointerdown', dn); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('keydown', e => { if(e.key===' '||e.key==='Enter') dn(); }); b.addEventListener('keyup', up); });
  s.add(rg(Tx(1148), 1, 6, 1, 3, v => { bw=v; apply(); }, v=>v+'px')); s.add(rg(Tx(1149), 0, 12, 1, 5, v => { off=v; apply(); }, v=>v+'px'));
};

DEMOS['mesh-gradient'] = root => {
  const s = shell(root, Tx(1150));
  const pal = ['#f472b6','#60a5fa','#34d399','#fbbf24','#a78bfa','#fb7185','#22d3ee'];
  s.body.innerHTML = pairHTML(Tx(1151), Tx(1152), side => `<div class="mg-${side} v2-stage" style="height:150px"></div>`);
  const mg = $('.mg-good', s.body), lin = $('.mg-bad', s.body);
  const mix = () => { const r = () => pal[Math.floor(Math.random()*pal.length)]; lin.style.background = `linear-gradient(135deg, ${r()}, ${r()})`; mg.style.background = [ [18,22],[82,12],[88,80],[12,86],[50,50] ].map(([x,y]) => `radial-gradient(at ${x+Math.round(Math.random()*10-5)}% ${y+Math.round(Math.random()*10-5)}%, ${r()} 0, transparent 58%)`).join(',') + ',#fff'; };
  mix(); s.add(btn(Tx(1153), mix, 'primary'));
};

DEMOS['aurora-gradient'] = root => {
  const s = shell(root, Tx(1154));
  let blur = 40;
  s.body.innerHTML = `<div class="v2-stage" style="height:190px;background:#0b1020"><div class="au-layer" style="position:absolute;inset:-20%"></div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:700 24px var(--sans);text-shadow:0 2px 12px rgba(0,0,0,.5)">Aurora</div></div>`;
  const layer = $('.au-layer', s.body); const cols = ['#22d3ee','#a78bfa','#34d399','#f472b6'];
  const blobs = cols.map((c,i) => { const d = h(`<i style="position:absolute;width:45%;height:55%;border-radius:50%;background:${c};opacity:.75"></i>`); layer.appendChild(d); return d; });
  let t = 0; const draw = () => { layer.style.filter = `blur(${blur}px)`; blobs.forEach((b,i) => { b.style.left = (20 + 30*Math.sin(t*.5+i*1.7) + i*8)+'%'; b.style.top = (15 + 25*Math.cos(t*.4+i*2.1))+'%'; }); };
  const loop = makeLoop(root, dt => { t += dt; draw(); }); s.add(playBtn(loop)); s.add(rg(Tx(1155), 0, 80, 2, 40, v => { blur=v; draw(); }, v=>v+'px'));
};

DEMOS['film-grain'] = root => {
  const s = shell(root, Tx(1156));
  let amt = .15;
  s.body.innerHTML = `<div class="v2-stage" style="height:190px;background:linear-gradient(135deg,#6366f1,#ec4899 60%,#f59e0b)"><svg width="100%" height="100%" style="position:absolute;inset:0;mix-blend-mode:overlay" aria-hidden="true"><filter id="fg-n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect class="fg-r" width="100%" height="100%" filter="url(#fg-n)" opacity=".15"/></svg><div style="position:absolute;left:20px;bottom:18px;color:#fff;font:700 26px var(--sans)">Film Grain<div style="font:400 13px var(--sans);opacity:.9"${Tx(1157)}`;
  s.add(rg(Tx(1158), 0, 0.8, 0.01, 0.15, v => { amt=v; $('.fg-r', s.body).setAttribute('opacity', v); }, v=>v.toFixed(2)));
};

DEMOS.halftone = root => {
  const s = shell(root, Tx(1159));
  const W=300, Hh=170; const src = document.createElement('canvas'); src.width=W; src.height=Hh; drawScene(src.getContext('2d'), W, Hh);
  const a = makeCanvas(W,Hh), b = makeCanvas(W,Hh); a.ctx.drawImage(src,0,0,W,Hh);
  s.body.innerHTML = pairHTML(Tx(1160), Tx(1161), () => '<div class="ht"></div>'); const hs = $$('.ht', s.body); hs[0].appendChild(a.c); hs[1].appendChild(b.c);
  const data = src.getContext('2d').getImageData(0,0,W,Hh).data;
  const draw = step => { const c=b.ctx; c.fillStyle='#fff'; c.fillRect(0,0,W,Hh); c.fillStyle='#111';
    // whole cells only, centered: the leftover width/height is split evenly so the grid has a symmetric inset and no dot is cut by the edge
    const nx=Math.floor(W/step), ny=Math.floor(Hh/step), ox=(W-nx*step)/2+step/2, oy=(Hh-ny*step)/2+step/2;
    for(let j=0;j<ny;j++) for(let k=0;k<nx;k++){ const x=ox+k*step, y=oy+j*step; const i=(Math.floor(y)*W+Math.floor(x))*4; const l=(data[i]*.299+data[i+1]*.587+data[i+2]*.114)/255; const r=Math.min((1-l)*step*.72, x, y, W-x, Hh-y); if(r>.3){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } } };
  s.add(rg(Tx(1162), 4, 16, 1, 8, draw, v=>v+'px'));
};

DEMOS.duotone = root => {
  const s = shell(root, Tx(1163));
  const W=300, Hh=170; const src = document.createElement('canvas'); src.width=W; src.height=Hh; const sc=src.getContext('2d'); drawScene(sc,W,Hh);
  const src2 = document.createElement('canvas'); src2.width=W; src2.height=Hh; const s2=src2.getContext('2d'); const g=s2.createLinearGradient(0,0,W,Hh); g.addColorStop(0,'#16a34a'); g.addColorStop(1,'#facc15'); s2.fillStyle=g; s2.fillRect(0,0,W,Hh); s2.fillStyle='#1d4ed8'; s2.beginPath(); s2.arc(90,90,55,0,7); s2.fill(); s2.fillStyle='#ef4444'; s2.fillRect(170,40,90,90);
  const a = makeCanvas(W,Hh), b = makeCanvas(W,Hh);
  s.body.innerHTML = pairHTML(Tx(1164), Tx(1165), () => '<div class="dd"></div>');
  const dd = $$('.dd', s.body); const ca=[makeCanvas(W,Hh),makeCanvas(W,Hh)], cb=[makeCanvas(W,Hh),makeCanvas(W,Hh)];
  dd[0].append(ca[0].c, ca[1].c); dd[1].append(cb[0].c, cb[1].c); ca[0].c.style.marginBottom='6px'; cb[0].c.style.marginBottom='6px';
  ca[0].ctx.drawImage(src,0,0); ca[1].ctx.drawImage(src2,0,0);
  const hex = c => [1,3,5].map(i => parseInt(c.slice(i,i+2),16));
  const apply = (dark, light) => { const d=hex(dark), l=hex(light); [[src,cb[0]],[src2,cb[1]]].forEach(([sr,cv]) => { const im = sr.getContext('2d').getImageData(0,0,W,Hh); const p = im.data; for(let i=0;i<p.length;i+=4){ const t=(p[i]*.299+p[i+1]*.587+p[i+2]*.114)/255; p[i]=d[0]+(l[0]-d[0])*t; p[i+1]=d[1]+(l[1]-d[1])*t; p[i+2]=d[2]+(l[2]-d[2])*t; } cv.ctx.putImageData(im,0,0); }); };
  const sets = [['#1e1b4b','#f9a8d4'],['#052e16','#bef264'],['#7c2d12','#fde68a'],['#111827','#67e8f9']];
  s.add(swatches(sets.map(x=>[Tx(1166),`linear-gradient(135deg,${x[0]} 50%,${x[1]} 50%)`]),0,(i)=>apply(...sets[i]),Tx(1167))); $$('.v2-sw button', s.bar).forEach((b,i)=>b.style.background=`linear-gradient(135deg,${sets[i][0]} 50%,${sets[i][1]} 50%)`);
  apply(...sets[0]);
};
