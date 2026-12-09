// ---------- c7 ----------
function scene(missing){ // SVG desk scene; `missing` index hides/changes one item
  const it = [
    `<rect x="40" y="150" width="560" height="14" rx="3" fill="#8b5e3c"/>`,
    `<rect x="70" y="80" width="120" height="70" rx="6" fill="#334155"/><rect x="78" y="88" width="104" height="54" rx="3" fill="#60a5fa"/>`,
    `<rect x="122" y="150" width="16" height="0"/>`,
    `<circle cx="250" cy="132" r="18" fill="#ef4444"/>`,
    `<rect x="300" y="110" width="40" height="40" rx="6" fill="#f59e0b"/>`,
    `<path d="M400,150 L420,70 L440,150 Z" fill="#10b981"/>`,
    missing===6 ? `<rect x="470" y="95" width="56" height="55" rx="8" fill="#6366f1"/>` : `<rect x="470" y="95" width="56" height="55" rx="8" fill="#ec4899"/>`,
    `<circle cx="560" cy="60" r="22" fill="#fde047"/>`,
    missing===8 ? '' : `<rect x="210" y="40" width="70" height="40" rx="4" fill="#a3a3a3"/><line x1="245" y1="80" x2="245" y2="110" stroke="#a3a3a3" stroke-width="4"/>`,
    `<rect x="360" y="20" width="60" height="44" rx="4" fill="#e5e7eb" stroke="#9ca3af"/>`
  ];
  return it.join('');
}
DEMOS.changeblind = root => {
  const s = shell(root, Tx(702));
  let flicker=true, diff=8, show=false;
  s.add(seg([[true,Tx(703)],[false,Tx(704)]], true, v => flicker=v, Tx(705)));
  s.add(btn(Tx(706), () => { diff = diff===8?6:8; show=false; }));
  s.add(btn(Tx(707), () => show=!show));
  s.body.innerHTML = `<svg class="cb-svg" viewBox="0 0 640 180" role="img" aria-label="${Tx(708)}"><g class="sc"></g><circle class="ans" r="44" fill="none" stroke="var(--bad)" stroke-width="3" style="display:none"/></svg><div class="small"${Tx(709)}`;
  const g=$('.sc',s.body), ans=$('.ans',s.body); let phase=0;
  const loop = makeLoop(root, (dt) => { phase += dt; const cyc = flicker ? 1.9 : 1.6; const t = phase % cyc;
    let html;
    if(flicker){ html = t<0.8 ? scene(-1) : t<0.95 ? '<rect width="640" height="180" fill="#9ca3af"/>' : t<1.75 ? scene(diff) : '<rect width="640" height="180" fill="#9ca3af"/>'; }
    else html = t<0.8 ? scene(-1) : scene(diff);
    if(g._h!==html){ g.innerHTML=html; g._h=html; }
    ans.style.display = show?'block':'none'; if(diff===8){ ans.setAttribute('cx',245); ans.setAttribute('cy',72); } else { ans.setAttribute('cx',498); ans.setAttribute('cy',122); } });
  s.add(playBtn(loop)); g.innerHTML = scene(-1);
};

DEMOS.inattentional = root => {
  const s = shell(root, Tx(710));
  const {c, ctx} = makeCanvas(640, 220); const ro=h('<div class="readout"></div>'); s.body.append(c, ro);
  let balls=[], t=0, running=false, bounces=0, raf=0, last=0;
  function init(){ balls = Array.from({length:6},(_,i)=>({x:80+i*90,y:60+(i%3)*50,vx:(i%2?1:-1)*(120+i*15),vy:(i%3-1||1)*110,black:i%2===0})); t=0; bounces=0; }
  function draw(){ const W=640,H=220; ctx.fillStyle='#f4f4f4'; ctx.fillRect(0,0,W,H);
    if(t>3.5 && t<7.5){ const gx = -80 + (t-3.5)/4*800; ctx.fillStyle='rgba(120,120,120,.75)'; ctx.beginPath(); ctx.arc(gx,110,46,0,Math.PI*2); ctx.fill(); }
    balls.forEach(b => { ctx.fillStyle=b.black?'#111':'#fff'; ctx.strokeStyle='#111'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(b.x,b.y,12,0,Math.PI*2); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle='#555'; ctx.font='12px system-ui, sans-serif'; ctx.fillText(running?`${Tx(711,Math.max(0,10-t).toFixed(1))}`: (t>=10?Tx(712):Tx(713)), 12, 20); }
  function step(now){ const dt=Math.min(.033,(now-last)/1000); last=now; t+=dt;
    balls.forEach(b => { b.x+=b.vx*dt; b.y+=b.vy*dt; if(b.x<12||b.x>628){ b.vx*=-1; b.x=clamp(b.x,12,628); if(b.black) bounces++; } if(b.y<12||b.y>208){ b.vy*=-1; b.y=clamp(b.y,12,208); if(b.black) bounces++; } });
    draw(); if(t<10) raf=requestAnimationFrame(step); else { running=false; draw(); ro.innerHTML = `${Tx(714,bounces)}"btn sm again"${Tx(715)}`; $('.again',ro).onclick=start; } }
  function start(){ cancelAnimationFrame(raf); init(); running=true; ro.textContent=Tx(716); last=performance.now(); raf=requestAnimationFrame(step); }
  s.add(btn(Tx(717), start, 'primary')); init(); draw();
};

DEMOS['capture-attn'] = root => {
  const s = shell(root, Tx(718));
  let on=false; s.add(seg([[false,Tx(719)],[true,Tx(720)]], false, v => { on=v; $$('.notif',s.body)[3].classList.toggle('cap', v); }, Tx(721)));
  s.body.innerHTML = [Tx(722),Tx(723),Tx(724),Tx(725),Tx(726),Tx(727)].map(t=>`<div class="notif"><i></i>${t}</div>`).join('') + Tx(728);
};

DEMOS.salience = root => {
  const s = shell(root, Tx(729));
  let sal=false; s.add(seg([[false,Tx(730)],[true,Tx(731)]], false, v => { sal=v; round(); }, Tx(732)));
  s.body.innerHTML = `<div class="find-grid"></div><div class="readout"></div>`;
  const g=$('.find-grid',s.body), ro=$('.readout',s.body); let t0=0; const hist={false:[],true:[]};
  function round(){ g.classList.toggle('salient', sal); g.innerHTML=''; const k=Math.floor(Math.random()*50); for(let i=0;i<50;i++){ const b=h(`<button aria-label="${i===k?Tx(733):Tx(734)}"></button>`); if(i===k){ b.classList.add('sq','t'); } b.onclick = () => { if(i!==k) return; const ms=Math.round(performance.now()-t0); hist[sal].push(ms); ro.innerHTML = `${Tx(735,ms,avg(hist.false),avg(hist.true))}`; round(); }; g.appendChild(b); } t0=performance.now(); }
  const avg = a => a.length ? Math.round(a.reduce((x,y)=>x+y,0)/a.length)+'ms' : '-';
  round();
};

DEMOS.figure = root => {
  const s = shell(root, Tx(736));
  s.body.innerHTML = pairHTML(Tx(737), Tx(738), side => `<div class="fg-page"${Tx(739)}"ln"></div><div class="ln" style="width:80%"></div><div class="ln"></div><div class="ln" style="width:60%"></div><div class="ln"></div><div class="ln" style="width:70%"></div>${side==='good'?'<div class="fg-scrim"></div>':''}<div class="fg-dlg ${side==='good'?'lift':'flat'}"${Tx(740)}"row" style="margin-top:8px"><span class="btn sm"${Tx(741)}"btn sm primary"${Tx(742)}`);
};

DEMOS.weight = root => {
  const s = shell(root, Tx(743));
  s.body.innerHTML = pairHTML(Tx(744), Tx(745), side => `<p style="margin:0;font-size:14px"${Tx(746)}"vw-row">${side==='bad'?Tx(747):Tx(748)}</div>`);
};

DEMOS.rhythm = root => {
  const s = shell(root, Tx(749));
  const badGaps=[3,13,6,19,4,10], badH=[30,38,28,36,32,30,40];
  s.body.innerHTML = pairHTML(Tx(750), Tx(751), side => `<div class="vr-list">${Array.from({length:7},(_,i)=>`<div class="it" style="height:${side==='bad'?badH[i]:32}px;margin-top:${i===0?0:side==='bad'?badGaps[i-1]:(i===4?24:8)}px">${i<4?Tx(752):Tx(753)}${Tx(754,i+1)}`).join('')}</div>`);
};

DEMOS.uniform = root => {
  const s = shell(root, Tx(755));
  s.add(chk(Tx(756), false, v => root.classList.toggle('gray', v)));
  const hs=[0,30,60,90,120,150,180,210,240,270,300,330];
  s.body.innerHTML = `<div class="small"${Tx(757)}"ramp">${hs.map(x=>`<div style="background:hsl(${x} 100% 50%)">${x}°</div>`).join('')}</div>
   <div class="small" style="margin-top:12px"${Tx(758)}"ramp">${hs.map(x=>`<div style="background:oklch(70% 0.14 ${x})">${x}°</div>`).join('')}</div>
   <p class="small" style="margin:10px 0 0"${Tx(759)}`;
};

// ---------- c8 ----------
DEMOS.fitts = root => {
  const s = shell(root, Tx(760));
  s.add(btn(Tx(761), () => { data=[]; plot(); }));
  s.body.innerHTML = `<div class="fitts-stage"><button class="fitts-s"${Tx(762)}"svgfig plot" viewBox="0 0 640 170" aria-label="${Tx(763)}"></svg><div class="readout"></div>`;
  const st=$('.fitts-stage',s.body), sb=$('.fitts-s',s.body), svg=$('.plot',s.body), ro=$('.readout',s.body); let data=[], t0=0, cur=null, trial=0;
  const sizes=[14,24,40,64];
  sb.onclick = () => { if(cur) return; const W=st.clientWidth; const w=sizes[trial%4]; const D = [0.35,0.6,0.85][Math.floor(trial/4)%3]*(W-120)+40; trial++;
    const b=h(`<button class="fitts-t" aria-label="${Tx(764)}"></button>`); b.style.width=b.style.height=w+'px'; b.style.left=(80+D)+'px'; b.style.top=(40+Math.random()*(st.clientHeight-80))+'px';
    b.onclick = () => { const mt=performance.now()-t0; const id=Math.log2(D/w+1); data.push({id,mt}); b.remove(); cur=null; plot(); }; st.appendChild(b); cur=b; t0=performance.now(); };
  function plot(){ const pts=data; let html=`<line x1="40" y1="140" x2="620" y2="140" style="stroke:var(--line2)"/><line x1="40" y1="10" x2="40" y2="140" style="stroke:var(--line2)"/><text x="620" y="160" text-anchor="end" font-size="11" style="fill:var(--muted)"${Tx(765)}"46" y="20" font-size="11" style="fill:var(--muted)"${Tx(766)}`;
    const maxMT = Math.max(1200, ...pts.map(p=>p.mt)); const X=id=>40+id/6*580, Y=mt=>140-mt/maxMT*125;
    pts.forEach(p => html += `<circle cx="${X(p.id)}" cy="${Y(p.mt)}" r="4" style="fill:var(--accent)"/>`);
    if(pts.length>=3){ const n=pts.length, mx=pts.reduce((a,p)=>a+p.id,0)/n, my=pts.reduce((a,p)=>a+p.mt,0)/n; const b=pts.reduce((a,p)=>a+(p.id-mx)*(p.mt-my),0)/(pts.reduce((a,p)=>a+(p.id-mx)**2,0)||1); const a=my-b*mx;
      html += `<line x1="${X(0.5)}" y1="${Y(a+b*0.5)}" x2="${X(5.8)}" y2="${Y(a+b*5.8)}" style="stroke:var(--fg)" stroke-dasharray="4 3"/>`; ro.innerHTML = `${Tx(767,n,Math.round(a),Math.round(b))}${b>0?Tx(768):''}`; }
    else ro.textContent = `${Tx(769,pts.length)}`;
    svg.innerHTML = html; }
  plot();
};

DEMOS.steering = root => {
  const s = shell(root, Tx(770));
  s.body.innerHTML = `<div class="st-stage"></div><div class="readout"></div>`;
  const st=$('.st-stage',s.body), ro=$('.readout',s.body); const tunnels=[{w:60,y:20,name:Tx(771)},{w:22,y:110,name:Tx(772)},{w:10,y:170,name:Tx(773)}]; const rec={};
  tunnels.forEach((T,i) => { const tun=h(`<div class="st-tun"></div>`), sp=h(`<div class="st-start" tabindex="0"${Tx(774)}`), en=h('<div class="st-end"></div>');
    [tun,sp,en].forEach(e => { e.style.top=T.y+'px'; e.style.height=Math.max(T.w,24)+'px'; }); tun.style.height=T.w+'px'; tun.style.top=(T.y+(Math.max(T.w,24)-T.w)/2)+'px'; en.style.height=T.w+'px'; en.style.top=tun.style.top;
    st.append(tun, sp, en); let go=false, t0=0;
    sp.addEventListener('pointerdown', e => { e.preventDefault(); sp.setPointerCapture(e.pointerId); go=true; t0=performance.now(); tun.classList.remove('fail','done'); });
    sp.addEventListener('pointermove', e => { if(!go) return; const r=tun.getBoundingClientRect(); const x=e.clientX, y=e.clientY;
      if(x>r.right){ go=false; const ms=Math.round(performance.now()-t0); rec[T.name]=ms; tun.classList.add('done'); paint(); return; }
      if(x>r.left && (y<r.top||y>r.bottom)){ go=false; tun.classList.add('fail'); rec[T.name]=Tx(775); paint(); } });
    sp.addEventListener('pointerup', () => { if(go){ go=false; tun.classList.add('fail'); rec[T.name]=Tx(776); paint(); } });
  });
  st.style.height = '230px';
  const paint = () => ro.innerHTML = tunnels.map(T => `${T.name}: <b>${rec[T.name]===undefined?'-':typeof rec[T.name]==='number'?rec[T.name]+'ms':rec[T.name]}</b>`).join(' · ');
  paint();
};

// ---------- c9 ----------
DEMOS.optalign = root => {
  const s = shell(root, Tx(777));
  s.add(chk(Tx(778), true, v => root.classList.toggle('guide-on', v))); root.classList.add('guide-on');
  s.body.innerHTML = pairHTML(Tx(779), Tx(780), side => `<div style="position:relative;padding-left:14px"><span class="guide" style="left:14px"></span><p class="quote ${side==='good'?'hang':''}" style="margin:0"${Tx(781)}"margin:6px 0 0;font-size:14px"${Tx(782)}`);
};

DEMOS.optcenter = root => {
  const s = shell(root, Tx(783));
  let guides=false; s.add(chk(Tx(784), false, v => { guides=v; $$('.gl',s.body).forEach(g=>g.style.display=v?'':'none'); }));
  const tri = dx => `<circle cx="60" cy="60" r="50" style="fill:var(--fg)"/><path d="M${45+dx},38 L${45+dx},82 L${83+dx},60 Z" style="fill:var(--bg)"/><g class="gl" style="display:none"><line x1="60" y1="0" x2="60" y2="120" style="stroke:var(--accent)"/><line x1="0" y1="60" x2="120" y2="60" style="stroke:var(--accent)"/><circle cx="${(45+45+83)/3+dx}" cy="60" r="3" style="fill:var(--warn)"/></g>`;
  // bbox center of triangle x: (45+83)/2=64 -> shift -4 to center bbox at 60
  s.body.innerHTML = pairHTML(Tx(785), Tx(786), side => `<svg viewBox="0 0 120 120" width="120" height="120" style="display:block;margin:4px auto">${tri(side==='bad'?-4:2)}</svg><div class="small" style="text-align:center">${side==='bad'?Tx(787):Tx(788)}</div>`);
};

DEMOS.optsize = root => {
  const s = shell(root, Tx(789));
  s.body.innerHTML = pairHTML(Tx(790), Tx(791), side => `<div style="font-size:42px;font-weight:${side==='bad'?700:650};letter-spacing:${side==='bad'?'0.01em':'-0.03em'};line-height:1.1">Display 42</div><div style="font-size:10.5px;font-weight:${side==='bad'?300:500};letter-spacing:${side==='bad'?'-0.01em':'0.03em'};margin-top:8px;line-height:1.5"${Tx(792)}`);
};

DEMOS.overshoot = root => {
  const s = shell(root, Tx(793));
  let os=true, gl=true; s.add(seg([[true,Tx(794)],[false,Tx(795)]], true, v => { os=v; draw(); }, Tx(796))); s.add(chk(Tx(797), true, v => { gl=v; draw(); }));
  s.body.innerHTML = `<svg class="svgfig" viewBox="0 0 640 200" role="img" aria-label="${Tx(798)}"></svg>`;
  const svg=$('svg',s.body);
  function draw(){ const top=40, base=160, o = os?6:0; const fg='var(--fg)';
    svg.innerHTML = `${gl?`<line x1="20" x2="620" y1="${top}" y2="${top}" style="stroke:var(--accent)" stroke-dasharray="4 3"/><line x1="20" x2="620" y1="${base}" y2="${base}" style="stroke:var(--accent)" stroke-dasharray="4 3"/><text x="24" y="${top-6}" font-size="11" style="fill:var(--accent)"${Tx(799)}"24" y="${base+16}" font-size="11" style="fill:var(--accent)"${Tx(800)}`:''}
     <g style="fill:${fg}"><rect x="90" y="${top}" width="22" height="${base-top}"/><rect x="168" y="${top}" width="22" height="${base-top}"/><rect x="90" y="${(top+base)/2-10}" width="100" height="20"/></g>
     <ellipse cx="300" cy="${(top+base)/2}" rx="${62+o*0.5-11}" ry="${(base-top)/2+o-11}" style="fill:none;stroke:${fg}" stroke-width="22"/>
     <path fill-rule="evenodd" d="M394,${base} L460,${top-o*1.6} L526,${base} Z M424,${base} L460,${top+38} L496,${base} Z" style="fill:${fg}"/><rect x="420" y="${base-46}" width="80" height="18" style="fill:${fg}"/>
     ${os&&gl?`<text x="372" y="${top-12}" font-size="11" style="fill:var(--bad)"${Tx(801)}`:''}`; }
  draw();
};

DEMOS.baseline = root => {
  const s = shell(root, Tx(802));
  s.body.innerHTML = pairHTML('align-items: center', 'align-items: baseline', side => `<div class="bl-row ${side==='bad'?'center':'base'}"><span class="bl-price">₩12,000</span><span class="bl-unit"${Tx(803)}"bl-badge"${Tx(804)}`);
};

DEMOS.tabular = root => {
  const s = shell(root, Tx(805));
  s.body.innerHTML = pairHTML(Tx(806), Tx(807), side => `<div class="tn ${side==='bad'?'prop':'tab'}" style="text-align:right">00:00.00</div><div class="${side==='bad'?'prop':'tab'}" style="font-variant-numeric:${side==='bad'?'proportional-nums':'tabular-nums'};text-align:right;font-size:14px;line-height:1.7;margin-top:6px">₩1,111,111<br>₩8,000,948<br>₩  101,710</div>`);
  const ts=$$('.tn',s.body); let t0=performance.now();
  const loop = makeLoop(root, () => { const ms=performance.now()-t0; const m=Math.floor(ms/60000), sec=Math.floor(ms/1000)%60, cs=Math.floor(ms/10)%100; const str=`${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}.${String(cs).padStart(2,'0')}`; ts.forEach(t=>t.textContent=str); });
  s.add(playBtn(loop));
};

DEMOS.kerning = root => {
  const s = shell(root, Tx(808));
  s.body.innerHTML = pairHTML('font-kerning: none', 'font-kerning: normal', side => `<div class="big-type kern" style="font-kerning:${side==='bad'?'none':'normal'};font-feature-settings:'kern' ${side==='bad'?0:1}">AVATAR<br>Type LT</div>`) + `<div class="row" style="margin-top:10px"><label class="small" style="white-space:nowrap"${Tx(809)}"mono ls">0em</b></label><input type="range" min="-0.08" max="0.2" step="0.01" value="0" aria-label="${Tx(810)}"></div>`;
  const r=$('input[type=range]',s.body); r.oninput = () => { $$('.kern',s.body).forEach(k=>k.style.letterSpacing=r.value+'em'); $('.ls',s.body).textContent=r.value+'em'; };
};

// ---------- c10 ----------
DEMOS.dyntype = root => {
  const s = shell(root, Tx(811));
  s.body.innerHTML = `<div class="row"><label class="small"${Tx(812)}"mono pct">100%</b></label><input type="range" min="1" max="2.2" step="0.05" value="1" style="max-width:260px" aria-label="${Tx(813)}"></div>` + pairHTML(Tx(814), Tx(815), side => `<div class="dt-card ${side==='bad'?'fixed':''}"><div class="ttl" style="font-weight:700"${Tx(816)}"color:var(--muted)"${Tx(817)}"btnrow"${Tx(818)}`);
  const r=$('input',s.body); r.oninput = () => { $$('.dt-card',s.body).forEach(c=>c.style.setProperty('--s',r.value)); $('.pct',s.body).textContent=Math.round(r.value*100)+'%'; };
};

DEMOS.situational = root => {
  const s = shell(root, Tx(819));
  s.add(seg([[false,Tx(820)],[true,Tx(821)]], false, v => $('.sun',s.body).classList.toggle('on', v), Tx(822)));
  s.body.innerHTML = `<div class="sun">${pairHTML(Tx(823), Tx(824), side => side==='bad' ? `<div class="lowc"><div style="font-size:13px"${Tx(825)}"font-size:11px"${Tx(826)}"margin-top:8px"${Tx(827)}` : `<div class="hic"><div style="font-size:15px;font-weight:700"${Tx(828)}"font-size:14px"${Tx(829)}"margin-top:8px;display:flex;gap:6px"${Tx(830)}"background:transparent;color:inherit;border:2px solid currentColor"${Tx(831)}`)}</div>`;
};

// ---------- c11 ----------
DEMOS.mixed = root => {
  const s = shell(root, Tx(832));
  const phr=[Tx(833),Tx(834),Tx(835),Tx(836),Tx(837)];
  s.body.innerHTML = `<div class="ghost-wrap"><div class="ghost" aria-hidden="true"></div><input class="field" aria-label="${Tx(838)}" autocomplete="off"></div><div class="readout"></div>`;
  const inp=$('input',s.body), gh=$('.ghost',s.body), ro=$('.readout',s.body); let sug='', acc=0, ign=0, dismissed=false;
  const upd = () => { const v=inp.value; const m = !dismissed && v.length>=2 ? phr.find(p=>p.startsWith(v) && p!==v) : null; const old=sug; sug = m ? m.slice(v.length) : ''; if(old && !sug && !m && v.length>0) {} gh.textContent = sug ? v + sug : ''; gh.style.color='var(--faint)';
    ro.innerHTML = `${Tx(839)}${sug?Tx(840):Tx(841)}${Tx(842,acc,ign)}`; };
  inp.addEventListener('keydown', e => { if(sug && (e.key==='Tab'||e.key==='ArrowRight') && inp.selectionStart===inp.value.length){ e.preventDefault(); inp.value+=sug; acc++; sug=''; upd(); } else if(e.key==='Escape' && sug){ dismissed=true; ign++; upd(); } });
  inp.addEventListener('input', () => { if(sug && !(gh.textContent||'').startsWith(inp.value)) ign++; if(!inp.value) dismissed=false; upd(); });
  gh.style.pointerEvents='none'; s.body.querySelector('.ghost-wrap').addEventListener('click', () => { if(sug && 'ontouchstart' in window){ inp.value+=sug; acc++; upd(); } });
  upd();
};

DEMOS.autonomy = root => {
  const s = shell(root, Tx(843));
  const lv=[[Tx(844),Tx(845)],[Tx(846),Tx(847)],[Tx(848),Tx(849)],[Tx(850),Tx(851)]];
  s.body.innerHTML = `<input type="range" min="0" max="3" step="1" value="1" aria-label="${Tx(852)}"><div class="row small" style="justify-content:space-between">${lv.map(l=>`<span>${l[1]}</span>`).join('')}</div><div class="mini-app" style="height:auto;padding:10px;margin-top:10px"></div>`;
  const r=$('input',s.body), box=$('.mini-app',s.body);
  const mails=[Tx(853),Tx(854),Tx(855),Tx(856)];
  function paint(){ const k=+r.value;
    box.innerHTML = mails.map((m,i)=>{ const ad = i===0||i===2; let right='';
      if(k===1 && ad) right=`<span class="small" style="color:var(--accent)"${Tx(857)}`;
      if(k===2 && ad) right=`<button class="btn sm"${Tx(858)}`;
      if(k===3 && ad) return `<div class="notif" style="opacity:.5"><i></i><s>${m}</s><span class="small" style="margin-left:auto"${Tx(859)}"btn sm"${Tx(860)}`;
      return `<div class="notif"><i></i>${m}<span style="margin-left:auto">${right}</span></div>`; }).join('') + `<p class="small" style="margin:8px 0 0">${[Tx(861),Tx(862),Tx(863),Tx(864)][k]}</p>`;
    $$('.btn.sm',box).forEach(b => b.onclick = () => { b.closest('.notif').style.opacity=.4; b.replaceWith(Object.assign(document.createElement('span'),{className:'small',textContent:b.textContent===Tx(865)?Tx(866):Tx(867)})); }); }
  r.oninput=paint; paint();
};

DEMOS.trust = root => {
  const s = shell(root, Tx(868));
  s.body.innerHTML = `<svg class="svgfig" viewBox="0 0 640 260" role="img" aria-label="${Tx(869)}">
   <line x1="70" y1="220" x2="380" y2="220" style="stroke:var(--line2)"/><line x1="70" y1="20" x2="70" y2="220" style="stroke:var(--line2)"/>
   <line x1="70" y1="220" x2="370" y2="25" style="stroke:var(--good)" stroke-width="2.5"/><text x="300" y="58" font-size="12" style="fill:var(--good)" transform="rotate(-33 300 58)"${Tx(870)}
   <text x="95" y="60" font-size="13" font-weight="700" style="fill:var(--bad)"${Tx(871)}"95" y="78" font-size="11.5" style="fill:var(--muted)"${Tx(872)}
   <text x="270" y="195" font-size="13" font-weight="700" style="fill:var(--warn)"${Tx(873)}"270" y="211" font-size="11.5" style="fill:var(--muted)"${Tx(874)}
   <text x="380" y="240" text-anchor="end" font-size="11.5" style="fill:var(--muted)"${Tx(875)}"76" y="16" font-size="11.5" style="fill:var(--muted)"${Tx(876)}
   <g transform="translate(410,40)"><rect width="215" height="170" rx="10" style="fill:var(--surface);stroke:var(--line)"/>
     <text x="14" y="26" font-size="12.5" font-weight="700"${Tx(877)}"14" y="48" font-size="12"${Tx(878)}"14" y="64" font-size="12"${Tx(879)}
     <rect x="14" y="80" width="120" height="8" rx="4" style="fill:var(--line2)"/><rect x="14" y="80" width="78" height="8" rx="4" style="fill:var(--warn)"/><text x="140" y="88" font-size="11" style="fill:var(--muted)"${Tx(880)}
     <text x="14" y="112" font-size="11.5" style="fill:var(--accent)"${Tx(881)}"14" y="134" font-size="11" style="fill:var(--muted)"${Tx(882)}"14" y="150" font-size="11" style="fill:var(--muted)"${Tx(883)}`;
};
