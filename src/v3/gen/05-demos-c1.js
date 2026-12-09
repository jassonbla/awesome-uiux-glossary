// ---------- c1 ----------
DEMOS.touch = root => {
  const s = shell(root, Tx(189));
  s.add(chk(Tx(190), true, v => root.classList.toggle('show-hit', v))); root.classList.add('show-hit');  // hit areas shown by default
  s.body.innerHTML = pairHTML(Tx(191), Tx(192), side => `<div class="${side==='good'?'loose':''}"><div class="tt-stage"></div></div><div class="readout"></div>`);
  $$('.panel', s.body).forEach(p => {
    const st = $('.tt-stage', p), ro = $('.readout', p); let hit=0, miss=0;
    const upd = () => ro.innerHTML = `${Tx(193,hit,miss)}`; upd();
    for(let i=0;i<5;i++){ const b = h(`<button class="tt-btn" aria-label="${Tx(194,i+1)}"></button>`);
      b.onclick = e => { e.stopPropagation(); hit++; upd(); b.classList.add('flash'); setTimeout(()=>b.classList.remove('flash'),200); }; st.appendChild(b); }
    st.onclick = () => { miss++; upd(); st.classList.remove('miss'); void st.offsetWidth; st.classList.add('miss'); };
  });
};

DEMOS.hysteresis = root => {
  const s = shell(root, Tx(195));
  const shake = s.add(btn(Tx(196), () => jitter()));
  s.body.innerHTML = `<input type="range" min="0" max="100" value="45" aria-label="${Tx(197)}">` + pairHTML(Tx(198), Tx(199), side => `
    <div class="hy-head"${Tx(200)}
    <div class="hy-track">${side==='bad'?'<i style="left:50%"><span>50</span></i>':'<i style="left:40%"><span>40</span></i><i style="left:60%"><span>60</span></i>'}<div class="hy-thumb"></div></div>
    <div class="readout"></div>`);
  const range = $('input', s.body); const P = $$('.panel', s.body);
  const st = {bad:{on:false,flips:0}, good:{on:false,flips:0}};
  function apply(v){
    const b = v >= 50; if(b!==st.bad.on){ st.bad.on=b; st.bad.flips++; }
    let g = st.good.on; if(!g && v>=60) g=true; else if(g && v<=40) g=false; if(g!==st.good.on){ st.good.on=g; st.good.flips++; }
    P.forEach(p => { const k=p.dataset.side; $('.hy-head',p).classList.toggle('compact', st[k].on); $('.hy-head',p).textContent = st[k].on?Tx(201):Tx(202); $('.hy-thumb',p).style.left=v+'%';
      $('.readout',p).innerHTML = `${Tx(203,Math.round(v))}"${k==='bad'&&st[k].flips>4?'no':''}">${st[k].flips}</b>`; });
  }
  range.oninput = () => apply(+range.value);
  let jt=0; function jitter(){ clearInterval(jt); let n=0; jt=setInterval(()=>{ const v = 50 + (Math.random()*2-1)*9; range.value=v; apply(v); if(++n>50){ clearInterval(jt);} }, 60); }
  apply(45); st.bad.flips=0; st.good.flips=0; apply(45);
};

function platformer(root, focus){
  const s = shell(root, focus==='buffer' ? Tx(204) : Tx(205));
  const opt = {coyote: true, buffer: true};
  s.add(chk(Tx(206), true, v => opt.coyote=v));
  s.add(chk(Tx(207), true, v => opt.buffer=v));
  const W=640, H=210, gy=160, pw=18;
  const {c, ctx} = makeCanvas(W,H); c.tabIndex=0; c.setAttribute('aria-label',Tx(208)); c.setAttribute('role','application');
  const ro = h(`<div class="readout"></div>`); s.body.append(c, ro);
  const plats = [[0,175],[255,335],[395,440],[505,640]];
  const P = {x:30,y:gy-pw,vy:0,ground:true,lastGround:0,jumped:false,buf:-1}; let t=0, deaths=0, cSaves=0, bSaves=0, pops=[];
  const SPEED=190, JV=430, G=1450;
  const over = x => plats.some(([a,b]) => x+pw>a+4 && x<b-4);
  function jump(kind){ P.vy=-JV; P.ground=false; P.jumped=true; if(kind) { pops.push({x:P.x,y:P.y,t:t,text:kind}); kind===Tx(209)?cSaves++:bSaves++; } }
  function press(){ const coy = opt.coyote && !P.ground && !P.jumped && (t-P.lastGround)<=0.1;
    if(P.ground) jump(); else if(coy) jump(Tx(210)); else if(opt.buffer) P.buf=t; }
  c.addEventListener('keydown', e => { if(e.code==='Space'||e.code==='ArrowUp'){ e.preventDefault(); if(!e.repeat) press(); }});
  c.addEventListener('pointerdown', e => { e.preventDefault(); c.focus(); press(); });
  const loop = makeLoop(root, dt => {
    t += dt; const prevFeet = P.y + pw;
    P.x += SPEED*dt; P.vy += G*dt; P.y += P.vy*dt;
    const feet = P.y + pw;
    if(P.vy>=0 && prevFeet<=gy+1 && feet>=gy && over(P.x)){ P.y=gy-pw; P.vy=0; if(!P.ground){ P.ground=true; P.jumped=false; if(opt.buffer && P.buf>=0 && t-P.buf<=0.12){ P.buf=-1; jump(Tx(211)); } } }
    else if(P.ground && !over(P.x)) { P.ground=false; }
    if(P.ground) P.lastGround=t;
    if(P.y>H+40 || P.x>W){ if(P.y>H+40) deaths++; Object.assign(P,{x:30,y:gy-pw,vy:0,ground:true,jumped:false,buf:-1}); }
    // draw
    const fg=css('--fg'), surf=css('--surface'), line=css('--line2');
    ctx.fillStyle=surf; ctx.fillRect(0,0,W,H);
    ctx.fillStyle=line; plats.forEach(([a,b]) => ctx.fillRect(a,gy,b-a,H-gy));
    ctx.fillStyle=fg; ctx.font='12px system-ui, sans-serif'; ctx.fillText(Tx(212), 12, 22);
    const inCoy = !P.ground && !P.jumped && (t-P.lastGround)<=0.1 && P.vy>=0;
    ctx.fillStyle = inCoy && opt.coyote ? css('--warn') : css('--accent');
    ctx.fillRect(P.x, P.y, pw, pw);
    if(P.buf>=0 && t-P.buf<=0.12){ ctx.strokeStyle=css('--good'); ctx.lineWidth=2; ctx.strokeRect(P.x-4,P.y-4,pw+8,pw+8); }
    pops = pops.filter(p => t-p.t < 0.8); pops.forEach(p => { ctx.globalAlpha = 1-(t-p.t)/0.8; ctx.fillStyle = p.text===Tx(213)?css('--warn'):css('--good'); ctx.font='bold 14px system-ui, sans-serif'; ctx.fillText(p.text, p.x-10, p.y-12-(t-p.t)*30); ctx.globalAlpha=1; });
    ro.innerHTML = `${Tx(214,deaths,cSaves,bSaves)}`;
  });
  s.add(playBtn(loop));
}
DEMOS.platformer = (root, term) => platformer(root, term.id==='input-buffer' ? 'buffer' : 'coyote');

DEMOS.gesture = root => {
  const s = shell(root, Tx(215));
  s.body.innerHTML = pairHTML(Tx(216), Tx(217), () => `<div class="gd-view"><div class="gd-list"></div></div><div class="readout"${Tx(218)}`);
  $$('.panel', s.body).forEach(p => {
    const good = p.dataset.side==='good', view=$('.gd-view',p), list=$('.gd-list',p), ro=$('.readout',p);
    for(let i=1;i<=14;i++) list.appendChild(h(`<div class="gd-row"><div class="del"${Tx(219)}"fg"${Tx(220,i)}`));
    let start=null, axis=null, row=null, y0=0, ly=0, rx0=0;
    const maxY = () => -(list.scrollHeight - view.clientHeight);
    view.addEventListener('pointerdown', e => { view.setPointerCapture(e.pointerId); start={x:e.clientX,y:e.clientY}; axis=null; y0=ly; row=e.target.closest('.gd-row'); rx0 = row ? (parseFloat(row.dataset.x)||0) : 0; if(row) $('.fg',row).style.transition='none'; ro.textContent=Tx(221); });
    view.addEventListener('pointermove', e => { if(!start) return; const dx=e.clientX-start.x, dy=e.clientY-start.y;
      if(good){ if(!axis && Math.hypot(dx,dy)>8){ axis = Math.abs(dx)>Math.abs(dy)?'x':'y'; ro.innerHTML = `${Tx(222)}${axis==='x'?Tx(223):Tx(224)}${Tx(225)}`; } }
      else { axis='both'; ro.innerHTML=Tx(226); }
      if(axis==='y'||axis==='both'){ ly = clamp(y0+dy, maxY(), 0); list.style.transform=`translateY(${ly}px)`; }
      if((axis==='x'||axis==='both') && row){ const x=clamp(rx0+dx,-80,0); $('.fg',row).style.transform=`translateX(${x}px)`; row.dataset.x=x; }
    });
    const end = () => { if(row){ const x=parseFloat(row.dataset.x)||0; const fx = x<-40?-80:0; const fg=$('.fg',row); fg.style.transition='transform .2s'; fg.style.transform=`translateX(${fx}px)`; row.dataset.x=fx; } start=null; row=null; };
    view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
  });
};

DEMOS.capture = root => {
  const s = shell(root, Tx(227));
  s.body.innerHTML = pairHTML(Tx(228), Tx(229), () => `<div class="pc-track"><div class="pc-fill"></div><div class="pc-knob" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100"></div></div><div class="readout"></div>`);
  $$('.panel', s.body).forEach(p => {
    const good=p.dataset.side==='good', tr=$('.pc-track',p), kn=$('.pc-knob',p), fill=$('.pc-fill',p), ro=$('.readout',p);
    let v=30, drag=false; const set = nv => { v=clamp(nv,0,100); kn.style.left=v+'%'; fill.style.width=v+'%'; kn.setAttribute('aria-valuenow',Math.round(v)); ro.innerHTML=`${Tx(230,Math.round(v))}${drag?Tx(231):Tx(232)}${!good&&drag?Tx(233):''}`; kn.classList.toggle('drag',drag); };
    kn.addEventListener('pointerdown', e => { e.preventDefault(); drag=true; if(good) kn.setPointerCapture(e.pointerId); else if(kn.hasPointerCapture(e.pointerId)) kn.releasePointerCapture(e.pointerId); set(v); });
    const target = good ? kn : tr;
    target.addEventListener('pointermove', e => { if(!drag) return; const r=tr.getBoundingClientRect(); set((e.clientX-r.left)/r.width*100); });
    target.addEventListener('pointerup', () => { drag=false; set(v); });
    target.addEventListener('pointercancel', () => { drag=false; set(v); });
    if(!good) tr.addEventListener('pointerdown', e => { if(tr.hasPointerCapture(e.pointerId)) tr.releasePointerCapture(e.pointerId); });
    kn.addEventListener('keydown', e => { if(e.key==='ArrowRight'||e.key==='ArrowUp'){ set(v+5); e.preventDefault(); } if(e.key==='ArrowLeft'||e.key==='ArrowDown'){ set(v-5); e.preventDefault(); } });
    set(30);
  });
};

DEMOS.cancel = root => {
  const s = shell(root, Tx(234));
  s.body.innerHTML = pairHTML(Tx(235), Tx(236), () => `<button class="press-btn"${Tx(237)}"readout"${Tx(238)}`);
  $$('.panel', s.body).forEach(p => {
    const good=p.dataset.side==='good', b=$('.press-btn',p), ro=$('.readout',p); let n=0, down=false;
    const run = () => { n++; ro.innerHTML = `<b class="no"${Tx(239,n)}`; };
    b.addEventListener('pointerdown', e => { down=true; b.classList.add('down'); b.setPointerCapture(e.pointerId); if(!good) run(); else ro.textContent=Tx(240); });
    b.addEventListener('pointermove', e => { if(!down||!good) return; const r=b.getBoundingClientRect(); const inside = e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom; b.classList.toggle('down', inside); ro.textContent = inside?Tx(241):Tx(242); });
    b.addEventListener('pointerup', e => { if(!down) return; down=false; b.classList.remove('down'); if(good){ const r=b.getBoundingClientRect(); const inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom; if(inside) run(); else ro.innerHTML=Tx(243); } });
    b.addEventListener('pointercancel', () => { down=false; b.classList.remove('down'); ro.innerHTML = good ? Tx(244) : ro.innerHTML; });
    b.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); run(); } });
  });
};

DEMOS.haptic = root => {
  const can = 'vibrate' in navigator;
  const s = shell(root, `${Tx(245)}${can?Tx(246):Tx(247)}`);
  s.body.innerHTML = pairHTML(Tx(248), Tx(249), () => `<div class="hp-val">0</div><input type="range" min="0" max="20" step="0.01" value="0" aria-label="${Tx(250)}"><div class="readout"></div>`);
  $$('.panel', s.body).forEach(p => {
    const good=p.dataset.side==='good', r=$('input',p), v=$('.hp-val',p), ro=$('.readout',p); let last=0, ticks=0;
    r.oninput = () => { const n=Math.round(+r.value); if(n!==last){ last=n; v.textContent=n; if(good){ ticks++; v.classList.add('tick'); setTimeout(()=>v.classList.remove('tick'),80); try{ navigator.vibrate && navigator.vibrate(8); }catch(e){} ro.innerHTML=`${Tx(251,ticks)}`; } } };
  });
};

// Custom drag scroller for momentum + rubber band
function dragScroller(view, {momentum, rubber}, onInfo){
  const content = view.firstElementChild; let off=0, v=0, mode='idle', raw=0, samples=[], raf=0, lastT=0;
  const minOff = () => Math.min(0, view.clientHeight - content.scrollHeight);
  const rb = (x, d) => (1 - 1/((x*0.55/d)+1))*d;
  const disp = r => { const mn=minOff(), d=view.clientHeight; if(r>0) return rubber? rb(r,d) : 0; if(r<mn) return rubber? mn - rb(mn-r,d) : mn; return r; };
  const paint = () => { content.style.transform = `translateY(${off}px)`; onInfo && onInfo(off, v, mode); };
  function tick(t){ const dt=Math.min(0.032,(t-lastT)/1000); lastT=t; const mn=minOff();
    if(off>0 || off<mn){ if(rubber){ const target = off>0?0:mn; const st={x:off,v}; springStep(st,target,170,26,dt); off=st.x; v=st.v; if(Math.abs(off-target)<0.4 && Math.abs(v)<8){ off=target; v=0; } } else { off=clamp(off,mn,0); v=0; } }
    else if(momentum){ v *= Math.pow(0.9975, dt*1000); off += v*dt; if(!rubber) { if(off>0||off<mn){ off=clamp(off,mn,0); v=0; } } }
    else v=0;
    paint(); if(Math.abs(v)>6 || off>0.4 || off<mn-0.4){ raf=requestAnimationFrame(tick);} else { mode='idle'; v=0; paint(); }
  }
  function coast(){ cancelAnimationFrame(raf); mode='coast'; lastT=performance.now(); raf=requestAnimationFrame(tick); }
  view.addEventListener('pointerdown', e => { view.setPointerCapture(e.pointerId); cancelAnimationFrame(raf); mode='drag'; raw = off; samples=[{y:e.clientY,t:performance.now()}]; v=0; view._y=e.clientY; });
  view.addEventListener('pointermove', e => { if(mode!=='drag') return; raw += e.clientY - view._y; view._y=e.clientY; off = disp(raw); const now=performance.now(); samples.push({y:e.clientY,t:now}); samples = samples.filter(s=>now-s.t<100); paint(); });
  const up = () => { if(mode!=='drag') return; const now=performance.now(); samples=samples.filter(s=>now-s.t<100); if(samples.length>1){ const a=samples[0], b=samples[samples.length-1]; v = (b.y-a.y)/Math.max(16,(b.t-a.t))*1000; } else v=0; if(!momentum) v=0; coast(); };
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
  view.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(raf); off = clamp(off - e.deltaY, minOff(), 0); paint(); }, {passive:false});
  view.tabIndex=0; view.addEventListener('keydown', e => { if(e.key==='ArrowDown'){ e.preventDefault(); v=-900; coast(); } if(e.key==='ArrowUp'){ e.preventDefault(); v=900; coast(); } });
  paint();
}
function scrollerDemo(root, hint, badL, goodL, badOpt, goodOpt){
  const s = shell(root, hint);
  s.body.innerHTML = pairHTML(badL, goodL, () => `<div class="ds-view"><div class="ds-content"></div></div><div class="readout"></div>`);
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good'; const c=$('.ds-content',p); for(let i=1;i<=30;i++) c.appendChild(h(`${Tx(252,i)}`)); const ro=$('.readout',p);
    dragScroller($('.ds-view',p), good?goodOpt:badOpt, (off,v,mode) => { ro.innerHTML = `${Tx(253,Math.round(-v))}${mode==='coast'?Tx(254):mode==='drag'?Tx(255):Tx(256)}`; }); });
}
DEMOS.momentum = root => scrollerDemo(root, Tx(257), Tx(258), Tx(259), {momentum:false,rubber:false}, {momentum:true,rubber:false});
DEMOS.rubber = root => scrollerDemo(root, Tx(260), Tx(261), Tx(262), {momentum:true,rubber:false}, {momentum:true,rubber:true});

DEMOS.snap = root => {
  const s = shell(root, Tx(263));
  s.body.innerHTML = pairHTML(Tx(264), 'scroll-snap-type: x mandatory', side => `<div class="snap ${side==='good'?'on':''}" tabindex="0" aria-label="${Tx(265)}">${[1,2,3,4,5,6].map(i=>`${Tx(266,i)}`).join('')}</div><div class="row"><button class="btn sm" data-d="-1">←</button><button class="btn sm" data-d="1">→</button></div>`);
  $$('.panel', s.body).forEach(p => { const sc=$('.snap',p); $$('[data-d]',p).forEach(b => b.onclick = () => sc.scrollBy({left:160*b.dataset.d, behavior: RM?'auto':'smooth'})); });
};

DEMOS.hover = root => {
  const s = shell(root, Tx(267));
  const showTri = {v:true}; s.add(chk(Tx(268), true, v => { showTri.v=v; }));
  const cats = {[Tx(269)]:[Tx(270),Tx(271),Tx(272),Tx(273),Tx(274),Tx(275)],[Tx(276)]:[Tx(277),Tx(278),Tx(279),Tx(280)],[Tx(281)]:[Tx(282),Tx(283),Tx(284)],[Tx(285)]:[Tx(286),Tx(287),Tx(288),Tx(289)]};
  s.body.innerHTML = pairHTML(Tx(290), Tx(291), () => `<div class="hv"><ul class="hv-menu">${Object.keys(cats).map(k=>`<li tabindex="0">${k}</li>`).join('')}</ul><div class="hv-sub"></div><svg aria-hidden="true"><polygon fill="currentColor" style="color:var(--accent);opacity:.15"/></svg></div><div class="readout"${Tx(292)}`);
  $$('.panel', s.body).forEach(p => {
    const good=p.dataset.side==='good', box=$('.hv',p), items=$$('li',p), sub=$('.hv-sub',p), poly=$('polygon',p), ro=$('.readout',p);
    let active=null, changes=0, locs=[], timer=0;
    const activate = li => { if(active===li) return; if(active) active.classList.remove('on'); active=li; li.classList.add('on'); sub.innerHTML = cats[li.textContent].map(x=>`<div>${x}</div>`).join(''); changes++; ro.textContent=`${Tx(293,changes-1)}`; };
    activate(items[0]); changes=1; ro.textContent=Tx(294);
    function towardSub(){ if(locs.length<2) return false; const br=box.getBoundingClientRect(), sr=sub.getBoundingClientRect(); const cur=locs[locs.length-1], prev=locs[0];
      const a={x:prev.x,y:prev.y}, b={x:sr.left-br.left,y:sr.top-br.top-20}, c={x:sr.left-br.left,y:sr.bottom-br.top+20};
      if(good && showTri.v) poly.setAttribute('points', `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`); else poly.setAttribute('points','');
      const sign=(p1,p2,p3)=>(p1.x-p3.x)*(p2.y-p3.y)-(p2.x-p3.x)*(p1.y-p3.y); const d1=sign(cur,a,b), d2=sign(cur,b,c), d3=sign(cur,c,a);
      const neg=d1<0||d2<0||d3<0, pos=d1>0||d2>0||d3>0; return !(neg&&pos) && cur.x>prev.x; }
    box.addEventListener('mousemove', e => { const r=box.getBoundingClientRect(); locs.push({x:e.clientX-r.left,y:e.clientY-r.top}); if(locs.length>4) locs.shift(); });
    box.addEventListener('mouseleave', () => poly.setAttribute('points',''));
    items.forEach(li => {
      li.addEventListener('mouseenter', () => { if(!good) return activate(li); const tryIt = () => { clearTimeout(timer); if(li.matches(':hover')){ if(towardSub()) timer=setTimeout(tryIt, 250); else activate(li); } }; tryIt(); });
      li.addEventListener('mousemove', () => { if(good && active!==li){ clearTimeout(timer); timer=setTimeout(()=>{ if(li.matches(':hover') && !towardSub()) activate(li); else if(li.matches(':hover')) timer=setTimeout(()=>li.matches(':hover')&&activate(li),250); }, 60); } });
      li.addEventListener('focus', () => activate(li));
    });
    sub.addEventListener('mouseenter', () => clearTimeout(timer));
  });
};
