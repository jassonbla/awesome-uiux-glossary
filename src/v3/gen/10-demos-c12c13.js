// ---------- c12 ----------
function hitDemo(root, focus){
  const s = shell(root, Tx(884));
  const opt = {stop: focus!=='impact', impact: focus==='impact', slow:false};
  s.add(chk(Tx(885), opt.stop, v => opt.stop=v)); s.add(chk(Tx(886), opt.impact, v => opt.impact=v)); s.add(chk(Tx(887), false, v => opt.slow=v));
  const W=640,H=220; const {c, ctx} = makeCanvas(W,H); c.tabIndex=0; c.setAttribute('aria-label',Tx(888)); const ro=h('<div class="readout"></div>'); s.body.append(c, ro);
  let t=0, freeze=0, shake=0, impactF=0, flash=0, hits=0, sparks=[], tx=W/2, punch=0;
  const hit = () => { hits++; if(opt.stop) freeze=0.09; shake=0.18; if(opt.impact) impactF=2; flash=0.12; punch=1; for(let i=0;i<10;i++){ const a=Math.random()*Math.PI*2; sparks.push({x:tx,y:110,vx:Math.cos(a)*300,vy:Math.sin(a)*300,l:.35}); } ro.innerHTML=`${Tx(889,hits)}`; };
  c.addEventListener('pointerdown', e => { const p=localPoint(e,c); const x=p.x/p.w*W, y=p.y/p.h*H; if(Math.hypot(x-tx,y-110)<46) hit(); c.focus(); });
  c.addEventListener('keydown', e => { if(e.code==='Space'||e.key==='Enter'){ e.preventDefault(); hit(); } });
  const loop = makeLoop(root, dtReal => { const dt = dtReal * (opt.slow?0.2:1);
    if(freeze>0){ freeze-=dt; } else { t+=dt; tx = W/2 + Math.sin(t*1.6)*200; sparks.forEach(sp=>{ sp.x+=sp.vx*dt; sp.y+=sp.vy*dt; sp.l-=dt; }); sparks=sparks.filter(sp=>sp.l>0); punch=Math.max(0,punch-dt*6); }
    shake=Math.max(0,shake-dt); flash=Math.max(0,flash-dt);
    const sx = shake>0 ? (Math.random()-.5)*14*(shake/0.18) : 0, sy = shake>0 ? (Math.random()-.5)*10*(shake/0.18) : 0;
    if(impactF>0){ impactF--; ctx.fillStyle='#000'; ctx.fillRect(0,0,W,H); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(tx,110,44,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=4; for(let i=0;i<14;i++){ const a=i/14*Math.PI*2; ctx.beginPath(); ctx.moveTo(tx+Math.cos(a)*60,110+Math.sin(a)*60); ctx.lineTo(tx+Math.cos(a)*200,110+Math.sin(a)*200); ctx.stroke(); } return; }
    ctx.save(); ctx.fillStyle=css('--surface'); ctx.fillRect(0,0,W,H); ctx.translate(sx,sy);
    ctx.strokeStyle=css('--line2'); ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(40,110); ctx.lineTo(W-40,110); ctx.stroke(); ctx.setLineDash([]);
    const r = 40*(1+punch*0.18); ctx.fillStyle = flash>0 ? '#fff' : css('--bad'); ctx.beginPath(); ctx.arc(tx,110,r,0,Math.PI*2); ctx.fill(); ctx.strokeStyle=css('--fg'); ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle=css('--warn'); sparks.forEach(sp => { ctx.globalAlpha=sp.l/.35; ctx.fillRect(sp.x-3,sp.y-3,6,6); }); ctx.globalAlpha=1;
    if(freeze>0){ ctx.fillStyle=css('--muted'); ctx.font='12px system-ui, sans-serif'; ctx.fillText(Tx(890), 12, 20); }
    ctx.restore(); });
  s.add(playBtn(loop)); ro.innerHTML=Tx(891);
}
DEMOS.hit = root => hitDemo(root, 'stop');
DEMOS['hit-impact'] = root => hitDemo(root, 'impact');

// ---------- c13 ----------
DEMOS.liveness = root => {
  const s = shell(root, Tx(892));
  s.add(btn(Tx(893), () => go(), 'primary'));
  s.body.innerHTML = pairHTML(Tx(894), Tx(895), () => `<div class="pl-res"${Tx(896)}"readout"></div>`);
  const P=$$('.panel',s.body); let timers=[];
  function go(){ timers.forEach(clearInterval); timers=[]; const t0=performance.now();
    P.forEach(p => { const good=p.dataset.side==='good', res=$('.pl-res',p), ro=$('.readout',p); res.innerHTML=Tx(897);
      const id=setInterval(() => { const sec=(performance.now()-t0)/1000; ro.textContent=`${Tx(898,sec.toFixed(1))}`;
        if(good && sec>=5){ clearInterval(id); res.innerHTML = Tx(899); $('button',res).onclick=go; ro.textContent=Tx(900); }
        if(!good && sec>=12){ ro.innerHTML = `${Tx(901,sec.toFixed(1))}"no"${Tx(902)}`; } }, 100); timers.push(id); }); }
};

DEMOS.deadlock = root => {
  const s = shell(root, Tx(903));
  let rule='left'; s.add(seg([['left',Tx(904)],['order',Tx(905)]], 'left', v => { rule=v; reset(); }, Tx(906)));
  s.add(btn(Tx(907), () => { ph.forEach(p => { if(p.st==='think') p.st='hungry'; }); paint(); }, 'primary'));
  s.add(btn(Tx(908), () => step())); const autoB = s.add(btn(Tx(909), () => { auto=!auto; autoB.textContent = auto?Tx(910):Tx(911); })); s.add(btn(Tx(912), () => reset()));
  s.body.innerHTML = `<div class="ph-wrap"><svg viewBox="0 0 260 260" role="img" aria-label="${Tx(913)}"></svg><div class="ph-log"></div></div>`;
  const svg=$('svg',s.body), log=$('.ph-log',s.body); let ph, forks, auto=false, msg='', steps=0;
  function reset(){ ph = Array.from({length:5},(_,i)=>({st:'think', hold:[], meals:0})); forks = Array(5).fill(-1); msg=''; steps=0; paint(); }
  const L = i => i, R = i => (i+1)%5;
  function step(){ steps++; const order = [0,1,2,3,4];
    for(const i of order){ const p=ph[i];
      if(p.st==='eat'){ if(Math.random()<0.5){ p.hold.forEach(f=>forks[f]=-1); p.hold=[]; p.st='think'; p.meals++; } continue; }
      if(p.st==='think'){ if(auto && Math.random()<0.3) p.st='hungry'; continue; }
      const first = rule==='left' ? L(i) : Math.min(L(i),R(i)); const second = rule==='left' ? R(i) : Math.max(L(i),R(i));
      const want = p.hold.length===0 ? first : second;
      if(forks[want]===-1){ forks[want]=i; p.hold.push(want); if(p.hold.length===2) p.st='eat'; } }
    const dead = ph.every(p => p.st==='hungry' && p.hold.length===1);
    msg = dead ? Tx(914) : (rule==='order' ? Tx(915) : '');
    if(dead && auto){ auto=false; autoB.textContent=Tx(916); }
    paint(); }
  setInterval(() => { if(auto && root.isConnected) step(); }, 450);
  function paint(){ const cx=130, cy=130; let html=`<circle cx="${cx}" cy="${cy}" r="62" style="fill:var(--surface);stroke:var(--line2)"/>`;
    for(let f=0;f<5;f++){ const a=(f-0.5)/5*Math.PI*2 - Math.PI/2; const holder=forks[f]; const x1=cx+Math.cos(a)*30, y1=cy+Math.sin(a)*30, x2=cx+Math.cos(a)*56, y2=cy+Math.sin(a)*56;
      html += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="4" stroke-linecap="round" style="stroke:${holder===-1?'var(--faint)':'var(--accent)'}"/><text x="${cx+Math.cos(a)*20}" y="${cy+Math.sin(a)*20+4}" text-anchor="middle" font-size="9" style="fill:var(--muted)">${f}</text>`; }
    ph.forEach((p,i) => { const a=i/5*Math.PI*2 - Math.PI/2 + Math.PI/5*0; const x=cx+Math.cos(a+Math.PI/5*0)*100, y=cy+Math.sin(a)*100; const col = p.st==='eat'?'var(--good)':p.st==='hungry'?(p.hold.length?'var(--warn)':'var(--bad)'):'var(--line2)';
      html += `<circle cx="${x}" cy="${y}" r="20" style="fill:${col}"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" style="fill:#fff">P${i}</text>`; });
    svg.innerHTML = html;
    log.innerHTML = ph.map((p,i)=>`<div>P${i}: <b>${p.st==='eat'?Tx(917):p.st==='hungry'?(p.hold.length?`${Tx(918,p.hold[0])}`:Tx(919)):Tx(920)}${Tx(921,p.meals)}`).join('') + `<div style="margin-top:6px">${msg}</div><div class="small" style="margin-top:4px"${Tx(922)}`; }
  // place forks between philosophers: philosopher i at angle i*72°, fork i at angle (i-0.5)*72°.
  reset();
};

DEMOS.linear = root => {
  const s = shell(root, Tx(923));
  const H = {
    a:{title:Tx(924), ok:true, ops:[{c:0,s:40,e:300,t:'write(x, 1)',p:170},{c:1,s:120,e:260,t:'read(x) → 0',p:140},{c:2,s:330,e:470,t:'read(x) → 1',p:400}], note:Tx(925)},
    b:{title:Tx(926), ok:false, ops:[{c:0,s:40,e:220,t:'write(x, 1)'},{c:1,s:280,e:430,t:'read(x) → 0'}], note:Tx(927)},
    c:{title:Tx(928), ok:false, ops:[{c:0,s:40,e:470,t:'write(x, 1)'},{c:1,s:80,e:200,t:'read(x) → 1'},{c:2,s:260,e:400,t:'read(x) → 0'}], note:Tx(929)}};
  let cur='a'; s.add(seg([['a',Tx(930)],['b',Tx(931)],['c',Tx(932)]], 'a', v => { cur=v; paint(); }, Tx(933)));
  s.body.innerHTML = `<svg class="svgfig lin-svg" viewBox="0 0 520 190" role="img" aria-label="${Tx(934)}"></svg><p class="small note" style="margin:6px 0 0"></p>`;
  const svg=$('svg',s.body), note=$('.note',s.body);
  function paint(){ const h_=H[cur]; let html=`<text x="0" y="16" font-size="13" font-weight="700" style="fill:${h_.ok?'var(--good)':'var(--bad)'}">${h_.ok?'✓':'✗'} ${h_.title}</text><line x1="40" y1="172" x2="510" y2="172" style="stroke:var(--line2)"/><text x="510" y="186" text-anchor="end" font-size="10.5" style="fill:var(--muted)"${Tx(935)}`;
    ['A','B','C'].forEach((n,i)=> html+=`<text x="10" y="${54+i*42}" font-size="12" font-weight="700">${n}</text><line x1="30" y1="${50+i*42}" x2="510" y2="${50+i*42}" style="stroke:var(--line)"/>`);
    h_.ops.forEach(o => { const y=50+o.c*42; const col = h_.ok?'var(--accent)':(o.t.includes('→ 0')?'var(--bad)':'var(--accent)');
      html += `<line x1="${o.s}" y1="${y}" x2="${o.e}" y2="${y}" stroke-width="10" stroke-linecap="round" style="stroke:${col}" opacity=".3"/><line x1="${o.s}" y1="${y-8}" x2="${o.s}" y2="${y+8}" style="stroke:${col}" stroke-width="2"/><line x1="${o.e}" y1="${y-8}" x2="${o.e}" y2="${y+8}" style="stroke:${col}" stroke-width="2"/><text x="${(o.s+o.e)/2}" y="${y-12}" text-anchor="middle" font-size="11" class="mono" style="font-family:var(--mono)">${o.t}</text>`;
      if(o.p) html += `<circle cx="${o.p}" cy="${y}" r="5" style="fill:var(--fg)"/>`; });
    if(h_.ok){ const pts=h_.ops.slice().sort((a,b)=>a.p-b.p); html += `<polyline points="${pts.map(o=>`${o.p},${50+o.c*42}`).join(' ')}" fill="none" style="stroke:var(--fg)" stroke-dasharray="3 3"/><text x="40" y="166" font-size="10.5" style="fill:var(--muted)"${Tx(936)}`; }
    svg.innerHTML = html; note.textContent = h_.note; }
  paint();
};

DEMOS.vacuous = root => {
  const s = shell(root, Tx(937));
  s.add(btn(Tx(938), () => { S.push('r'); paint(); })); s.add(btn(Tx(939), () => { S.push('b'); paint(); })); s.add(btn(Tx(940), () => { S.pop(); paint(); })); s.add(btn(Tx(941), () => { S=[]; paint(); }));
  s.body.innerHTML = `<div class="set" style="min-height:44px;border:1px dashed var(--line2);border-radius:var(--r);padding:4px 10px;display:flex;align-items:center;flex-wrap:wrap"></div><div class="vt-eval" style="margin-top:8px"></div>
    <div class="pair" style="margin-top:12px"><div class="panel"><div class="tag bad"${Tx(942)}"todo-bad"></div></div><div class="panel"><div class="tag good"${Tx(943)}"todo-good"></div></div></div>`;
  let S=['r','r'];
  function paint(){ $('.set',s.body).innerHTML = (S.length? S.map(x=>`<span class="vt-chip" style="background:${x==='r'?'#ef4444':'#3b82f6'}">${x==='r'?'R':'B'}</span>`).join('') : Tx(944)) ;
    const all=S.every(x=>x==='r'), some=S.some(x=>x==='r'); const vac = S.length===0;
    $('.vt-eval',s.body).innerHTML = `${Tx(945)}"pill ${vac?'v':all?'t':'f'}">${all}</span> ${vac?Tx(946):''}${Tx(947)}"pill ${some?'t':'f'}">${some}</span> ${vac?Tx(948):''}<br><span style="color:var(--muted)">// JS: S.every(isRed) === ${all}, S.some(isRed) === ${some}</span>`;
    const tasks = S.map((x,i)=>({name:Tx(949)+(i+1), done:x==='r'}));
    const list = tasks.map(t=>`<div class="small">${t.done?'☑':'☐'} ${t.name}</div>`).join('');
    $('.todo-bad',s.body).innerHTML = list + (tasks.every(t=>t.done) ? Tx(950) : '');
    $('.todo-good',s.body).innerHTML = tasks.length===0 ? Tx(951) : list + (tasks.every(t=>t.done) ? Tx(952) : ''); }
  paint();
};
