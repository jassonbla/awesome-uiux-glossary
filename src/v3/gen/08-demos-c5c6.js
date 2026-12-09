// ---------- c5 ----------
DEMOS.direct = root => {
  const s = shell(root, Tx(527));
  s.body.innerHTML = pairHTML(Tx(528), Tx(529), side => `<div class="crop-stage"><div class="crop-box">${side==='good'?'<div class="crop-h" aria-hidden="true"></div>':''}</div></div>${side==='bad'?'<div class="nums">'+['x','y','w','h'].map(k=>`<label>${k} (%)<input class="field" type="number" data-k="${k}" style="padding:3px 6px"></label>`).join('')+'</div>':'<div class="readout"></div>'}`);
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', stg=$('.crop-stage',p), box=$('.crop-box',p); const b={x:10,y:10,w:40,h:40};
    const paint = () => { Object.assign(box.style,{left:b.x+'%',top:b.y+'%',width:b.w+'%',height:b.h+'%'}); if(good) $('.readout',p).textContent = `x ${Math.round(b.x)} · y ${Math.round(b.y)} · w ${Math.round(b.w)} · h ${Math.round(b.h)} (%)`; else $$('[data-k]',p).forEach(i => { if(document.activeElement!==i) i.value=Math.round(b[i.dataset.k]); }); };
    if(!good){ $$('[data-k]',p).forEach(i => i.oninput = () => { b[i.dataset.k]=clamp(+i.value||0,0,100); paint(); }); }
    else { let mode=null, sx=0, sy=0, s0=null;
      box.addEventListener('pointerdown', e => { e.preventDefault(); box.setPointerCapture(e.pointerId); mode = e.target.classList.contains('crop-h')?'resize':'move'; sx=e.clientX; sy=e.clientY; s0={...b}; });
      box.addEventListener('pointermove', e => { if(!mode) return; const r=stg.getBoundingClientRect(); const dx=(e.clientX-sx)/r.width*100, dy=(e.clientY-sy)/r.height*100;
        if(mode==='move'){ b.x=clamp(s0.x+dx,0,100-b.w); b.y=clamp(s0.y+dy,0,100-b.h); } else { b.w=clamp(s0.w+dx,8,100-b.x); b.h=clamp(s0.h+dy,8,100-b.y); } paint(); });
      const up=()=>mode=null; box.addEventListener('pointerup',up); box.addEventListener('pointercancel',up); }
    paint(); });
};

DEMOS.mapping = root => {
  const s = shell(root, Tx(530));
  s.add(btn(Tx(531), () => newTask()));
  // burner index: 0 TL,1 TR,2 BL,3 BR
  s.body.innerHTML = pairHTML(Tx(532), Tx(533), side => `<div class="stove"><div class="burners">${[0,1,2,3].map(i=>`<div class="burner" data-b="${i}"></div>`).join('')}</div><div class="knobs" style="grid-template-columns:repeat(${side==='bad'?4:2},30px)"></div></div><div class="readout"></div>`);
  const badOrder=[0,2,1,3], goodOrder=[0,1,2,3]; let target=3; const tries={bad:0,good:0};
  const names=[Tx(534),Tx(535),Tx(536),Tx(537)];
  $$('.panel', s.body).forEach(p => { const side=p.dataset.side, ord = side==='bad'?badOrder:goodOrder, kn=$('.knobs',p);
    ord.forEach((bi,k) => { const b=h(`<button class="knob" aria-label="${Tx(538,k+1)}"></button>`); b.onclick = () => { const bur=$(`[data-b="${bi}"]`,p); const on=!bur.classList.contains('on'); bur.classList.toggle('on',on); b.classList.toggle('on',on); if(on){ tries[side]++; } upd(p,side); }; kn.appendChild(b); }); });
  function upd(p, side){ const ok = $(`[data-b="${target}"]`,p).classList.contains('on'); $('.readout',p).innerHTML = `${Tx(539,tries[side])}${ok?Tx(540):''}`; }
  function newTask(){ target = Math.floor(Math.random()*4); tries.bad=tries.good=0; $$('.panel',s.body).forEach(p => { $$('.burner,.knob',p).forEach(x=>x.classList.remove('on','target')); $(`[data-b="${target}"]`,p).classList.add('target'); upd(p,p.dataset.side); }); s.bar.querySelector('.hint').innerHTML = `${Tx(541,names[target])}`; }
  newTask();
};

DEMOS.affordance = root => {
  const s = shell(root, Tx(542));
  s.body.innerHTML = pairHTML(Tx(543), Tx(544), side => side==='bad' ? `
    <div style="font-size:14px;line-height:2"${Tx(545)}"padding:6px 0;border-top:1px solid var(--line)"${Tx(546)}"padding:6px 0;border-top:1px solid var(--line)"${Tx(547)}` : `
    <div class="row"><button class="btn primary"${Tx(548)}"btn"${Tx(549)}
    <div style="margin-top:8px;font-size:14px"${Tx(550)}"display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line)"><span style="color:var(--faint);cursor:grab" aria-hidden="true"${Tx(551)}"margin-left:auto;color:var(--faint)">›</span></div><div style="display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line)"><span style="color:var(--faint);cursor:grab" aria-hidden="true"${Tx(552)}"margin-left:auto;color:var(--faint)"${Tx(553)}"#t-affordance" style="text-decoration:underline"${Tx(554)}`);
  $$('.panel',s.body)[0].addEventListener('click', e => toast($$('.panel',s.body)[0], Tx(555)));
};

DEMOS.gulfs = root => {
  const s = shell(root, Tx(556));
  s.body.innerHTML = `<svg class="svgfig" viewBox="0 0 640 230" role="img" aria-label="${Tx(557)}">
   <defs><marker id="arrG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--fg)"/></marker></defs>
   <rect x="20" y="70" width="140" height="90" rx="14" style="fill:var(--surface);stroke:var(--line2)"/><text x="90" y="110" text-anchor="middle" font-size="15" font-weight="700"${Tx(558)}"90" y="132" text-anchor="middle" font-size="12" style="fill:var(--muted)"${Tx(559)}
   <rect x="480" y="70" width="140" height="90" rx="14" style="fill:var(--surface);stroke:var(--line2)"/><text x="550" y="110" text-anchor="middle" font-size="15" font-weight="700"${Tx(560)}"550" y="132" text-anchor="middle" font-size="12" style="fill:var(--muted)"${Tx(561)}
   <path d="M160,90 C260,30 380,30 480,90" fill="none" style="stroke:var(--fg)" stroke-width="2" marker-end="url(#arrG)"/>
   <path d="M480,140 C380,200 260,200 160,140" fill="none" style="stroke:var(--fg)" stroke-width="2" marker-end="url(#arrG)"/>
   <text x="320" y="30" text-anchor="middle" font-size="14" font-weight="700"${Tx(562)}"320" y="50" text-anchor="middle" font-size="12" style="fill:var(--muted)"${Tx(563)}
   <text x="320" y="205" text-anchor="middle" font-size="14" font-weight="700"${Tx(564)}"320" y="224" text-anchor="middle" font-size="12" style="fill:var(--muted)"${Tx(565)}`;
};

DEMOS.evaluation = root => {
  const s = shell(root, Tx(566));
  s.body.innerHTML = pairHTML(Tx(567), Tx(568), () => `<textarea class="field" rows="2"${Tx(569)}"row" style="margin-top:8px"><button class="btn primary"${Tx(570)}"st small"></span></div>`);
  $$('.panel',s.body).forEach(p => { const good=p.dataset.side==='good', b=$('button',p), st=$('.st',p), ta=$('textarea',p);
    if(good) ta.oninput = () => st.textContent=Tx(571);
    b.onclick = async () => { if(!good) return; st.innerHTML=Tx(572); await sleep(600); st.innerHTML=`<span class="ok"${Tx(573)}${new Date().toLocaleTimeString(LOCALE(),{hour:'2-digit',minute:'2-digit'})}`; }; });
};

DEMOS.mode = root => {
  const s = shell(root, Tx(574));
  s.body.innerHTML = pairHTML(Tx(575), Tx(576), side => `<input class="field" type="password" placeholder="${Tx(577)}" aria-label="${Tx(578)}">${side==='good'?Tx(579):''}<div class="row" style="margin-top:8px"><button class="btn primary"${Tx(580)}"btn sm mode"${Tx(581)}"readout"></div>`);
  $$('.panel',s.body).forEach(p => { const good=p.dataset.side==='good', inp=$('input',p), ro=$('.readout',p), warn=$('.small[style]',p); let caps=true;
    inp.addEventListener('beforeinput', e => { if(caps && e.data && /[a-z]/.test(e.data)){ e.preventDefault(); const st=inp.selectionStart, en=inp.selectionEnd; inp.setRangeText(e.data.toUpperCase(), st, en, 'end'); } });
    $('.mode',p).onclick = () => { caps=!caps; $('.mode',p).textContent = caps?Tx(582):Tx(583); if(warn) warn.style.visibility = caps?'visible':'hidden'; };
    $('.btn.primary',p).onclick = () => { ro.innerHTML = inp.value==='hello' ? Tx(584) : `<b class="no"${Tx(585)}${good?'':Tx(586)}`; };
  });
};

DEMOS.offload = root => {
  const s = shell(root, Tx(587));
  s.body.innerHTML = pairHTML(Tx(588), Tx(589), side => `<input class="field" type="text" placeholder="${Tx(590)}" aria-label="${Tx(591)}">${side==='good'?'<ul class="rules small" style="list-style:none;padding:0;margin:8px 0 0"></ul>':''}<div class="row" style="margin-top:8px"><button class="btn primary"${Tx(592)}"readout"></div>`);
  const rules=[[Tx(593),v=>v.length>=8],[Tx(594),v=>/\d/.test(v)],[Tx(595),v=>/[^A-Za-z0-9가-힣\s]/.test(v)]];
  $$('.panel',s.body).forEach(p => { const good=p.dataset.side==='good', inp=$('input',p), ro=$('.readout',p), ul=$('.rules',p);
    const paint = () => { if(ul) ul.innerHTML = rules.map(([t,f]) => `<li style="color:${f(inp.value)?'var(--good)':'var(--muted)'}">${f(inp.value)?'✓':'○'} ${t}</li>`).join(''); };
    inp.oninput = paint; paint();
    $('button',p).onclick = () => { const ok = rules.every(([,f])=>f(inp.value)); ro.innerHTML = ok ? Tx(596) : (good ? Tx(597) : Tx(598)); if(!good && !ok) inp.value=''; };
  });
};

DEMOS.viscosity = root => {
  const s = shell(root, Tx(599));
  s.body.innerHTML = pairHTML(Tx(600), Tx(601), side => `<div class="vis" style="display:flex;flex-wrap:wrap;gap:6px;--brand:#2563eb">${Array.from({length:12},(_,i)=>`<button class="btn sm" style="background:${side==='bad'?'#2563eb':'var(--brand)'};color:#fff;border:0">${[Tx(602),Tx(603),Tx(604),Tx(605),Tx(606),Tx(607),Tx(608),Tx(609),Tx(610),Tx(611),Tx(612),Tx(613)][i]}</button>`).join('')}</div>${side==='good'?Tx(614):''}<div class="readout"></div>`);
  $$('.panel',s.body).forEach(p => { const good=p.dataset.side==='good', ro=$('.readout',p); let edits=0;
    const upd = () => { const done = $$('.vis button',p).every(b => good ? $('.vis',p).style.getPropertyValue('--brand')==='#7c3aed' : b.dataset.done); ro.innerHTML = `${Tx(615,edits)}${done?Tx(616):''}`; };
    if(good) $('.tok',p).onclick = () => { $('.vis',p).style.setProperty('--brand','#7c3aed'); edits=1; upd(); };
    else $$('.vis button',p).forEach(b => b.onclick = () => { if(b.dataset.done) return; b.style.background='#7c3aed'; b.dataset.done=1; edits++; upd(); });
    upd(); });
};

DEMOS.premature = root => {
  const s = shell(root, Tx(617));
  s.body.innerHTML = `<div class="tag bad"${Tx(618)}"steps"${Tx(619)}"arr"${Tx(620)}"arr"${Tx(621)}"arr"${Tx(622)}"arr">→</span><span class="hot"${Tx(623)}
   <div class="tag good" style="margin-top:14px"${Tx(624)}"steps"><span class="hot"${Tx(625)}"arr"${Tx(626)}"arr"${Tx(627)}
   <p class="small" style="margin:12px 0 0"${Tx(628)}`;
};

// ---------- c6 ----------
DEMOS.scent = root => {
  const s = shell(root, Tx(629));
  s.body.innerHTML = pairHTML(Tx(630), Tx(631), side => `<div class="links" style="display:flex;flex-direction:column;gap:6px;font-size:14px"></div><div class="readout"></div>`);
  const sets = { bad:[[Tx(632),Tx(633)],[Tx(634),Tx(635)],[Tx(636),Tx(637)],[Tx(638),Tx(639)]],
                 good:[[Tx(640),Tx(641)],[Tx(642),Tx(643)],[Tx(644),Tx(645)],[Tx(646),Tx(647)]] };
  $$('.panel',s.body).forEach(p => { const side=p.dataset.side, box=$('.links',p), ro=$('.readout',p); let clicks=0;
    sets[side].forEach(([l,dest]) => { const a=h(`<button class="btn" style="text-align:left"></button>`); a.textContent=l; a.onclick=()=>{ clicks++; ro.innerHTML = `${Tx(648,clicks)}${dest.includes('✓')?`<b class="ok">${dest}</b>`:dest}`; }; box.appendChild(a); }); });
};

DEMOS.foraging = root => {
  const s = shell(root, Tx(649));
  s.body.innerHTML = `<svg class="svgfig" viewBox="0 0 640 240" role="img" aria-label="${Tx(650)}">
    <line x1="60" y1="200" x2="620" y2="200" style="stroke:var(--line2)"/><line x1="60" y1="20" x2="60" y2="200" style="stroke:var(--line2)"/>
    <text x="620" y="222" text-anchor="end" font-size="12" style="fill:var(--muted)"${Tx(651)}"66" y="30" font-size="12" style="fill:var(--muted)"${Tx(652)}
    <path d="M60,200 C140,90 230,70 600,58" fill="none" style="stroke:var(--accent)" stroke-width="2.5"/>
    <line x1="0" y1="200" x2="260" y2="60" style="stroke:var(--fg)" stroke-dasharray="5 4"/>
    <circle cx="232" cy="75" r="6" style="fill:var(--warn)"/>
    <text x="244" y="100" font-size="12.5" font-weight="700"${Tx(653)}"244" y="118" font-size="12" style="fill:var(--muted)"${Tx(654)}"244" y="134" font-size="12" style="fill:var(--muted)"${Tx(655)}
    <text x="400" y="50" font-size="12" style="fill:var(--accent)"${Tx(656)}
    <text x="70" y="190" font-size="11" style="fill:var(--muted)"${Tx(657)}
    <p class="small" style="margin:6px 0 0"${Tx(658)}`;
};

DEMOS.disclosure = root => {
  const s = shell(root, Tx(659));
  const adv=[Tx(660),Tx(661),Tx(662),'DPI',Tx(663),Tx(664),Tx(665),Tx(666)];
  s.body.innerHTML = pairHTML(Tx(667), Tx(668), side => `<div style="font-size:13px;display:grid;gap:6px">${[Tx(669),Tx(670),Tx(671)].map(x=>`<label>${x}<select class="field" style="padding:4px"${Tx(672)}`).join('')}${side==='bad'?adv.map(x=>`<label>${x}<select class="field" style="padding:4px"${Tx(673)}`).join(''):`<details><summary style="cursor:pointer;font-weight:600"${Tx(674,adv.length)}"display:grid;gap:6px;margin-top:6px">${adv.map(x=>`<label>${x}<select class="field" style="padding:4px"${Tx(675)}`).join('')}</div></details>`}</div>`);
  $$('.panel',s.body).forEach(p => { p.style.maxHeight='330px'; p.style.overflow='auto'; });
};

DEMOS.facets = root => {
  const s = shell(root, Tx(676));
  const colors={[Tx(677)]:'#111',[Tx(678)]:'#d4d4d4',[Tx(679)]:'#1e3a8a',[Tx(680)]:'#d6c3a3'}, sizes=['S','M','L'], prices=[Tx(681),Tx(682),Tx(683)];
  const items=[]; let n=0; Object.keys(colors).forEach(c => sizes.forEach(z => { if((n++)%3!==1) items.push({c, z, p:prices[n%3], name:Tx(684)+n}); }));
  s.body.innerHTML = `<div class="facets"><div class="fc"></div><div><div class="small res"></div><div class="prod"></div></div></div>`;
  const sel={c:new Set(), z:new Set(), p:new Set()}; const fc=$('.fc',s.body);
  const match = (it, skip) => ['c','z','p'].every(k => k===skip || sel[k].size===0 || sel[k].has(it[k]));
  function paint(){ const facetDefs=[['c',Tx(685),Object.keys(colors)],['z',Tx(686),sizes],['p',Tx(687),prices]];
    fc.innerHTML = facetDefs.map(([k,lab,opts]) => `<fieldset><legend>${lab}</legend>${opts.map(o => { const cnt=items.filter(it=>match(it,k)&&it[k]===o).length; return `<label class="${cnt?'':'zero'}"><span><input type="checkbox" data-k="${k}" value="${o}" ${sel[k].has(o)?'checked':''}> ${o}</span><span class="c">${cnt}</span></label>`; }).join('')}</fieldset>`).join('');
    $$('input',fc).forEach(i => i.onchange = () => { i.checked ? sel[i.dataset.k].add(i.value) : sel[i.dataset.k].delete(i.value); paint(); const again=$(`input[data-k="${i.dataset.k}"][value="${i.value}"]`,fc); again&&again.focus(); });
    const res=items.filter(it=>match(it)); $('.res',s.body).textContent=`${Tx(688,res.length)}`; $('.prod',s.body).innerHTML = res.map(it=>`<div style="background:${colors[it.c]}">${it.z} · ${it.p}</div>`).join(''); }
  paint();
};

DEMOS.semantic = root => {
  const s = shell(root, Tx(689));
  const rows=[[Tx(690),Tx(691)],[Tx(692),Tx(693)],[Tx(694),Tx(695)],[Tx(696),Tx(697)],[Tx(698),Tx(699)]];
  s.body.innerHTML = pairHTML(Tx(700), Tx(701), side => `<div style="display:flex;flex-direction:column;gap:6px">${rows.map(r=>`<span class="btn" style="text-align:left;cursor:default">${side==='bad'?r[0]:r[1]}</span>`).join('')}</div>`);
};
