// ---------- c2 ----------
DEMOS.latency = root => {
  const s = shell(root, Tx(295));
  s.body.innerHTML = `<div class="row"><label class="small" for="lat-r"${Tx(296)}"mono" id="lat-v"></b><span class="small" id="lat-z"></span></div><input id="lat-r" type="range" min="0" max="3000" step="50" value="800">` +
   pairHTML(Tx(297), Tx(298), () => `<button class="btn" style="width:100%;height:44px"${Tx(299)}"pl-res">-</div>`);
  const r=$('#lat-r',s.body), vv=$('#lat-v',s.body), z=$('#lat-z',s.body);
  r.id=''; const upd=()=>{ const ms=+r.value; vv.textContent=ms+'ms'; z.textContent = ms<=100?Tx(300): ms<=1000?Tx(301):Tx(302); }; r.oninput=upd; upd();
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', b=$('button',p), res=$('.pl-res',p);
    b.onclick = async () => { const ms=+r.value, t0=performance.now(); b.disabled=!good; if(good){ b.classList.add('primary'); res.innerHTML=`<span class="spin"${Tx(303)}`; } else res.textContent='-';
      await sleep(ms); b.disabled=false; b.classList.remove('primary'); res.innerHTML=`<b class="ok"${Tx(304)}"small">${Math.round(performance.now()-t0)}ms</span>`; }; });
};

DEMOS.pacing = root => {
  const s = shell(root, Tx(305));
  const {c, ctx} = makeCanvas(640, 230); s.body.appendChild(c);
  let t=0, frame=0; const lanes=[{name:Tx(306),pattern:[2],x:0,next:0,hist:[],lastT:0},{name:Tx(307),pattern:[1,3],x:0,next:0,pi:0,hist:[],lastT:0}];
  const loop = makeLoop(root, dt => { t += 1/60; frame++;
    const fg=css('--fg'), surf=css('--surface'), mut=css('--muted');
    ctx.fillStyle=surf; ctx.fillRect(0,0,640,230);
    lanes.forEach((L,i) => { if(frame>=L.next){ const step = L.pattern[(L.pi=(L.pi||0)+1)%L.pattern.length]; L.next = frame+step; L.x = ((t*180)%560)+40; L.hist.push(Math.round((t-L.lastT)*1000)); L.lastT=t; if(L.hist.length>60) L.hist.shift(); }
      const y0 = i*115; ctx.fillStyle=mut; ctx.font='12px system-ui, sans-serif'; ctx.fillText(L.name, 12, y0+18);
      ctx.fillStyle = i===0? css('--good') : css('--bad'); ctx.beginPath(); ctx.arc(L.x, y0+48, 13, 0, Math.PI*2); ctx.fill();
      L.hist.forEach((ms,k) => { const hh = Math.min(40, ms*0.7); ctx.fillStyle = ms>40? css('--bad') : fg; ctx.globalAlpha=.55; ctx.fillRect(40+k*9, y0+108-hh, 6, hh); ctx.globalAlpha=1; });
    });
  });
  s.add(playBtn(loop));
};

DEMOS.spring = root => {
  const s = shell(root, Tx(308));
  const prm = {k:170, c:18};
  s.body.innerHTML = `<div class="sp-track" data-k="ease"><span class="lab"${Tx(309)}"sp-target"></div><div class="sp-ball"></div></div>
   <div class="sp-track" data-k="spring"><span class="lab"${Tx(310)}"sp-target"></div><div class="sp-ball"></div></div>
   <div class="row"><label class="small"${Tx(311)}"mono" data-o="k">170</b></label><input type="range" min="40" max="500" value="170" data-p="k" style="width:140px">
   <label class="small"${Tx(312)}"mono" data-o="c">18</b></label><input type="range" min="4" max="50" value="18" data-p="c" style="width:140px"></div>`;
  $$('input[data-p]',s.body).forEach(i => i.oninput = () => { prm[i.dataset.p]=+i.value; $(`[data-o="${i.dataset.p}"]`,s.body).textContent=i.value; });
  const tracks=$$('.sp-track',s.body); let target=0.15; const E={from:0.15,to:0.15,t0:0}, S={x:0.15,v:0}; let now=0, eNow=0.15;
  const ease = x => x<.5 ? 4*x*x*x : 1-Math.pow(-2*x+2,3)/2;
  const setT = (x) => { target=clamp(x,0.04,0.96); E.from=eNow; E.to=target; E.t0=now; tracks.forEach(tr=>$('.sp-target',tr).style.left=(target*100)+'%'); loop.play(); };
  tracks.forEach(tr => tr.addEventListener('pointerdown', e => { const p=localPoint(e,tr); setT(p.x/p.w); }));
  const kb = btn(Tx(313), () => setT(target<0.5?0.85:0.15)); s.add(kb);
  const loop = makeLoop(root, dt => { now+=dt; const u=clamp((now-E.t0)/0.6,0,1); eNow = lerp(E.from,E.to,ease(u)); springStep(S,target,prm.k,prm.c,dt);
    $('.sp-ball',tracks[0]).style.left=(eNow*100)+'%'; $('.sp-ball',tracks[1]).style.left=(S.x*100)+'%'; });
  tracks.forEach(tr=>$('.sp-target',tr).style.left='15%');
};

DEMOS.interrupt = root => {
  const s = shell(root, Tx(314));
  s.body.innerHTML = pairHTML(Tx(315), Tx(316), () => `<div class="drawer-wrap"><div class="drawer"${Tx(317)}"row" style="margin-top:8px"><button class="btn primary"${Tx(318)}"readout" style="margin:0"></span></div>`);
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', d=$('.drawer',p), b=$('button',p), ro=$('.readout',p); let busy=false, ignored=0;
    d.addEventListener('transitionend', () => busy=false);
    b.onclick = () => { if(!good && busy){ ignored++; ro.innerHTML=`${Tx(319)}"no">${ignored}</b>`; return; } busy=true; d.classList.toggle('open'); if(good) ro.textContent=Tx(320); }; });
};

DEMOS.velocity = root => {
  const s = shell(root, Tx(321));
  s.body.innerHTML = pairHTML(Tx(322), Tx(323), () => `<div class="vc-track"><div class="slot" style="left:10px"></div><div class="slot" style="right:10px"></div><div class="vc-puck" tabindex="0" aria-label="${Tx(324)}"></div></div><div class="readout"></div>`);
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', tr=$('.vc-track',p), pk=$('.vc-puck',p), ro=$('.readout',p);
    const maxX = () => tr.clientWidth-60; let x=10, drag=false, samples=[], anim=0, gx=0;
    const put = () => pk.style.transform=`translateX(${x}px)`; put();
    pk.addEventListener('pointerdown', e => { cancelAnimationFrame(anim); pk.getAnimations().forEach(a=>a.cancel()); drag=true; pk.setPointerCapture(e.pointerId); gx=e.clientX-x; samples=[{x:e.clientX,t:performance.now()}]; });
    pk.addEventListener('pointermove', e => { if(!drag) return; x=clamp(e.clientX-gx, 0, maxX()+20); put(); const n=performance.now(); samples.push({x:e.clientX,t:n}); samples=samples.filter(s=>n-s.t<90); });
    const release = (vIn) => { drag=false; const n=performance.now(); let v = vIn; if(v===undefined){ samples=samples.filter(s=>n-s.t<90); v = samples.length>1 ? (samples.at(-1).x-samples[0].x)/Math.max(16,samples.at(-1).t-samples[0].t)*1000 : 0; }
      const proj = x + v*0.18; const tgt = proj > tr.clientWidth/2-25 ? maxX()-0 : 10; ro.innerHTML=`${Tx(325,Math.round(v))}`;
      if(good){ const S={x, v}; let last=performance.now(); const step=t=>{ const dt=Math.min(.032,(t-last)/1000); last=t; springStep(S,tgt,220,24,dt); x=S.x; put(); if(Math.abs(S.x-tgt)>.3||Math.abs(S.v)>5) anim=requestAnimationFrame(step); else { x=tgt; put(); } }; anim=requestAnimationFrame(step); }
      else { const from=x; x=tgt; pk.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${tgt}px)`}],{duration:450,easing:'ease-in-out'}); put(); } };
    pk.addEventListener('pointerup', () => drag && release()); pk.addEventListener('pointercancel', () => drag && release());
    pk.addEventListener('keydown', e => { if(e.key==='ArrowRight') release(1400); if(e.key==='ArrowLeft') release(-1400); });
  });
};

DEMOS.constancy = root => {
  const s = shell(root, Tx(326));
  const data=[[Tx(327),82],[Tx(328),45],[Tx(329),30],[Tx(330),61],[Tx(331),24],[Tx(332),38],[Tx(333),52]];
  s.body.innerHTML = pairHTML(Tx(334), Tx(335), () => `<div class="oc-list">${data.map(([n,v])=>`<div class="oc-row ${n===Tx(336)?'hl':''}" data-n="${n}" data-v="${v}"><span class="nm">${n}</span><span class="bar" style="width:${v*2}px"></span><span class="small mono">${v}</span></div>`).join('')}</div>`);
  const sorts = {v:(a,b)=>b.dataset.v-a.dataset.v, n:(a,b)=>a.dataset.n.localeCompare(b.dataset.n,LOCALE()), r:()=>Math.random()-.5};
  const doSort = k => $$('.panel', s.body).forEach(p => { const L=$('.oc-list',p), rows=$$('.oc-row',L); const sorted=[...rows].sort(sorts[k]); const m=()=>sorted.forEach(r=>L.appendChild(r)); if(p.dataset.side==='good' && !RM) flip(rows,m,500); else m(); });
  s.add(seg([['n',Tx(337)],['v',Tx(338)],['r',Tx(339)]], null, k => doSort(k), Tx(340)));
};

DEMOS.spatial = root => {
  const s = shell(root, Tx(341));
  const cols=['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899'];
  s.body.innerHTML = pairHTML(Tx(342), Tx(343), () => `<div class="scg"><div class="scg-grid">${cols.map((c,i)=>`<button style="background:${c}" data-i="${i}"${Tx(344,i+1)}`).join('')}</div><div class="scg-detail"><button class="x"${Tx(345)}"margin:6px 0 0;opacity:.85"${Tx(346)}`);
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', st=$('.scg',p), det=$('.scg-detail',p); let from=null;
    $$('.scg-grid button',p).forEach(b => b.onclick = () => { from=b; det.style.background=b.style.background; det.style.display='block'; const sr=st.getBoundingClientRect(), br=b.getBoundingClientRect();
      if(good && !RM) det.animate([{transform:`translate(${br.left-sr.left}px,${br.top-sr.top}px) scale(${br.width/sr.width},${br.height/sr.height})`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
      else det.animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:RM?1:250}); $('.x',det).focus(); });
    $('.x',det).onclick = () => { const sr=st.getBoundingClientRect(), br=from.getBoundingClientRect();
      const a = good && !RM ? det.animate([{transform:'none'},{transform:`translate(${br.left-sr.left}px,${br.top-sr.top}px) scale(${br.width/sr.width},${br.height/sr.height})`}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'}) : det.animate([{opacity:1},{opacity:0}],{duration:RM?1:200});
      a.onfinish = () => { det.style.display='none'; from.focus(); }; };
  });
};

DEMOS.optimistic = root => {
  const s = shell(root, Tx(347));
  const net = {fail:false}; s.add(chk(Tx(348), false, v => net.fail=v));
  s.body.innerHTML = pairHTML(Tx(349), Tx(350), () => `<div class="like"><button class="heart" aria-pressed="false" aria-label="${Tx(351)}">♥</button><span><b class="cnt"${Tx(352)}"st small"></span></div><div class="readout"></div>`);
  const server = () => new Promise((res, rej) => setTimeout(() => net.fail ? rej(new Error('fail')) : res(), 1200));
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', hb=$('.heart',p), cnt=$('.cnt',p), st=$('.st',p); let liked=false, n=128, busy=false;
    const paint = () => { hb.classList.toggle('on',liked); hb.setAttribute('aria-pressed',String(liked)); cnt.textContent=n; };
    hb.onclick = async () => { if(busy && !good) return; const want=!liked;
      if(good){ liked=want; n+=want?1:-1; paint(); try{ await server(); }catch(e){ liked=!want; n+=want?-1:1; paint(); toast(p,Tx(353)); } }
      else { busy=true; st.innerHTML='<span class="spin"></span>'; try{ await server(); liked=want; n+=want?1:-1; paint(); st.textContent=''; }catch(e){ st.innerHTML=Tx(354); } busy=false; } };
  });
};

DEMOS.progressive = root => {
  const s = shell(root, Tx(355));
  s.add(btn(Tx(356), () => run(), 'primary'));
  s.body.innerHTML = pairHTML(Tx(357), Tx(358), () => `<div class="pr-page"></div>`);
  const P=$$('.pr-page',s.body); let token=0;
  const done = `<div class="pr-real-h"${Tx(359)}"pr-real-t"${Tx(360)}`;
  async function run(){ const my=++token; const [bad,good]=P;
    bad.innerHTML='<div class="pr-center"><span class="spin"></span></div>';
    good.innerHTML='<div class="skel h"></div><div class="skel t"></div><div class="skel t" style="width:80%"></div><div class="skel img"></div>';
    await sleep(300); if(my!==token) return; good.children[0].outerHTML=Tx(361);
    await sleep(500); if(my!==token) return; good.children[1].remove(); good.children[1].outerHTML=Tx(362);
    await sleep(500); if(my!==token) return; good.lastElementChild.outerHTML='<div class="pr-img blur"></div>';
    await sleep(1100); if(my!==token) return; $('.pr-img',good).classList.remove('blur'); bad.innerHTML = done + '<div class="pr-img"></div>';
  }
  P.forEach(p => p.innerHTML=Tx(363));
};

// ---------- c3 ----------
DEMOS.anchor = root => {
  const s = shell(root, Tx(364));
  s.add(btn(Tx(365), () => insert(), 'primary')); s.add(btn(Tx(366), () => reset()));
  s.body.innerHTML = pairHTML(Tx(367), Tx(368), () => `<div class="sa-box" tabindex="0"></div>`);
  const boxes=$$('.sa-box',s.body);
  const paras = i => i===6 ? Tx(369) : `${Tx(370,i+1)}`;
  function reset(){ boxes.forEach(b => { b.innerHTML = Array.from({length:14},(_,i)=>paras(i)).join(''); const r=$('.reading',b); b.scrollTop = 0; b.scrollTop = (r.getBoundingClientRect().top - b.getBoundingClientRect().top) - 70; }); }
  function insert(){ boxes.forEach((b,i) => { const el=h(Tx(371)); const before=b.scrollHeight; b.prepend(el); if(i===1) b.scrollTop += b.scrollHeight-before; }); }
  requestAnimationFrame(reset);
  new IntersectionObserver((es,o)=>{ if(es[0].isIntersecting){ reset(); o.disconnect(); } }).observe(root);
};

DEMOS['restore-scroll'] = root => {
  const s = shell(root, Tx(372));
  s.body.innerHTML = pairHTML(Tx(373), Tx(374), () => `<div class="mini-app" tabindex="-1"></div>`);
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', app=$('.mini-app',p); let saved=0, lastId=0;
    const list = () => { app.innerHTML = Array.from({length:40},(_,i)=>`<button class="it" data-i="${i+1}"${Tx(375,i+1)}`).join(''); app.scrollTop = good?saved:0; if(good&&lastId){ const el=$(`[data-i="${lastId}"]`,app); el&&el.focus({preventScroll:true}); } };
    app.addEventListener('click', e => { const it=e.target.closest('.it'); if(it){ saved=app.scrollTop; lastId=+it.dataset.i; app.innerHTML=`<div style="padding:10px"><button class="btn sm back"${Tx(376)}"margin:10px 0 4px"${Tx(377,lastId)}"small"${Tx(378)}`; app.scrollTop=0; $('.back',app).focus(); }
      else if(e.target.closest('.back')) list(); });
    list(); });
};

DEMOS.persist = root => {
  const s = shell(root, Tx(379));
  s.add(btn(Tx(380), () => reload()));
  s.body.innerHTML = pairHTML(Tx(381), Tx(382), () => `<textarea class="field" rows="4" placeholder="${Tx(383)}"></textarea><div class="readout"></div>`);
  const [bad, good] = $$('.panel', s.body).map(p => ({ta:$('textarea',p), ro:$('.readout',p)}));
  const KEY='uiux-glossary-draft';
  good.ta.value = store.get(KEY) || ''; good.ro.textContent = good.ta.value ? Tx(384) : '';
  good.ta.oninput = () => { store.set(KEY, good.ta.value); good.ro.innerHTML = `<span class="ok"${Tx(385,new Date().toLocaleTimeString(LOCALE()))}`; };
  function reload(){ [bad,good].forEach(x => { x.ta.style.opacity=0; }); setTimeout(() => { bad.ta.value=''; bad.ro.innerHTML=Tx(386); good.ta.value=store.get(KEY)||''; good.ro.innerHTML = good.ta.value? Tx(387) : Tx(388); [bad,good].forEach(x=>x.ta.style.opacity=1); }, 250); }
};

DEMOS['restore-state'] = root => {
  const s = shell(root, Tx(389));
  s.add(btn(Tx(390), () => relaunch(), 'primary'));
  s.body.innerHTML = pairHTML(Tx(391), Tx(392), () => `<div class="mini-app" style="padding:8px"></div>`);
  const apps = $$('.panel', s.body).map(p => ({good:p.dataset.side==='good', el:$('.mini-app',p), st:{tab:Tx(393),q:'',only:false}}));
  function render(a){ const {tab,q,only}=a.st; a.el.innerHTML = `<div class="seg" role="tablist">${[Tx(394),Tx(395),Tx(396)].map(t=>`<button role="tab" aria-selected="${t===tab}" tabindex="${t===tab?0:-1}" data-t="${t}">${t}</button>`).join('')}</div><div role="tabpanel" style="margin-top:10px">${tab===Tx(397)?`<input class="field" placeholder="${Tx(398)}" value="${q.replace(/"/g,'&quot;')}"><label class="chk" style="margin-top:8px"><input type="checkbox" ${only?'checked':''}${Tx(399)}`: tab===Tx(400)?Tx(401):Tx(402)}</div>`;
    $$('[data-t]',a.el).forEach(b => b.onclick = () => { a.st.tab=b.dataset.t; render(a); });
    const tl=$('[role=tablist]',a.el); tl.onkeydown = e => { if(!/Arrow(Left|Right)|Home|End/.test(e.key)) return; e.preventDefault(); const bs=$$('[role=tab]',tl), i=bs.indexOf(document.activeElement); const j = e.key==='Home'?0 : e.key==='End'?bs.length-1 : (i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length; a.st.tab=bs[j].dataset.t; render(a); $$('[role=tab]',a.el)[j].focus(); };
    const inp=$('input.field',a.el); if(inp) inp.oninput=()=>a.st.q=inp.value; const c=$('input[type=checkbox]',a.el); if(c) c.onchange=()=>a.st.only=c.checked; }
  function relaunch(){ apps.forEach(a => { const saved = JSON.stringify(a.st); a.el.innerHTML=Tx(403); setTimeout(() => { a.st = a.good ? JSON.parse(saved) : {tab:Tx(404),q:'',only:false}; render(a); }, 500); }); }
  apps.forEach(render);
};

DEMOS.focus = root => {
  const s = shell(root, Tx(405));
  s.body.innerHTML = pairHTML(Tx(406), Tx(407), () => `<div class="fm-wrap"><p class="small" style="margin:0 0 8px"${Tx(408)}"row"><button class="btn"${Tx(409)}"btn open"${Tx(410)}"btn"${Tx(411)}"fm-modal" role="dialog" aria-modal="true" aria-label="${Tx(412)}"><div class="dlg"><p style="margin:0 0 10px"${Tx(413)}"row"><button class="btn cancel"${Tx(414)}"btn primary ok2"${Tx(415)}"readout"></div>`);
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', m=$('.fm-modal',p), opener=$('.open',p), ro=$('.readout',p);
    const close = () => { m.classList.remove('open'); if(good) opener.focus(); };
    opener.onclick = () => { m.classList.add('open'); if(good) $('.cancel',m).focus(); };
    $('.cancel',m).onclick = close; $('.ok2',m).onclick = close;
    p.addEventListener('keydown', e => { if(!m.classList.contains('open')) return; if(e.key==='Escape' && good){ e.preventDefault(); close(); }
      if(e.key==='Tab' && good){ const f=$$('button',m); const i=f.indexOf(document.activeElement); e.preventDefault(); f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus(); } });
    const upd = () => { const a=document.activeElement; const inside = p.contains(a); ro.innerHTML = `${Tx(416)}${inside ? (a.textContent.trim()||a.tagName) + (m.contains(a)?Tx(417):(m.classList.contains('open')?Tx(418):'')) : (a===document.body?Tx(419):Tx(420))}</b>`; };
    document.addEventListener('focusin', upd); m.addEventListener('transitionend', upd); p.addEventListener('click', () => setTimeout(upd,0)); upd();
  });
};

DEMOS.resumption = root => {
  const s = shell(root, Tx(421));
  s.body.innerHTML = `<svg class="svgfig" viewBox="0 0 640 210" role="img" aria-label="${Tx(422)}">
   <defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--warn)" stroke-width="2"/></pattern></defs>
   <text x="0" y="18" font-size="12" fill="var(--muted)"${Tx(423)}
   <g transform="translate(0,40)"><text x="0" y="14" font-size="12"${Tx(424)}
     <rect x="110" y="0" width="200" height="22" rx="4" fill="var(--fg)" opacity=".85"/><text x="120" y="15" font-size="11" fill="var(--bg)" style="fill:var(--bg)"${Tx(425)}
     <rect x="310" y="0" width="90" height="22" rx="4" fill="var(--accent)" opacity=".8"/><text x="318" y="15" font-size="11" style="fill:#fff"${Tx(426)}
     <rect x="400" y="0" width="130" height="22" fill="url(#hatch)" opacity=".7"/><text x="410" y="40" font-size="11" fill="var(--warn)" style="fill:var(--warn)"${Tx(427)}
     <rect x="530" y="0" width="110" height="22" rx="4" fill="var(--fg)" opacity=".85"/></g>
   <g transform="translate(0,120)"><text x="0" y="14" font-size="12"${Tx(428)}
     <rect x="110" y="0" width="200" height="22" rx="4" fill="var(--fg)" opacity=".85"/><text x="120" y="15" font-size="11" style="fill:var(--bg)"${Tx(429)}
     <rect x="310" y="0" width="90" height="22" rx="4" fill="var(--accent)" opacity=".8"/><text x="318" y="15" font-size="11" style="fill:#fff"${Tx(430)}
     <rect x="400" y="0" width="35" height="22" fill="url(#hatch)" opacity=".7"/>
     <rect x="435" y="0" width="205" height="22" rx="4" fill="var(--fg)" opacity=".85"/><text x="400" y="40" font-size="11" fill="var(--good)" style="fill:var(--good)"${Tx(431)}
  </svg>`;
};
