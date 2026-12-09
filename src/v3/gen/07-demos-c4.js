// ---------- c4 ----------
DEMOS.degrade = root => {
  const s = shell(root, Tx(432));
  let down=false; s.add(chk(Tx(433), false, v => { down=v; render(); }));
  s.body.innerHTML = pairHTML(Tx(434), Tx(435), () => `<div class="mini-app" style="padding:10px;height:auto;min-height:190px"></div>`);
  const P=$$('.panel',s.body);
  function render(){ P.forEach(p => { const good=p.dataset.side==='good', a=$('.mini-app',p);
    if(down && !good){ a.innerHTML = `<div class="pr-center" style="position:static;height:170px;flex-direction:column;gap:6px"><b class="no"${Tx(436)}"small"${Tx(437)}`; return; }
    a.innerHTML = `${Tx(438)}"small"${Tx(439)}"btn primary sm" style="margin:8px 0"${Tx(440)}
     <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:4px"><div class="small" style="font-weight:600;color:var(--fg)"${Tx(441)}${down ? Tx(442) : Tx(443)}</div>`; }); }
  render();
};

DEMOS.enhance = root => {
  const s = shell(root, Tx(444));
  const layers=[['HTML',Tx(445)],['CSS',Tx(446)],['JS',Tx(447)],[Tx(448),Tx(449)]];
  const envs={modern:[1,1,1,1], old:[1,1,1,0], nojs:[1,1,0,0], text:[1,0,0,0]};
  s.add(seg([['modern',Tx(450)],['old',Tx(451)],['nojs',Tx(452)],['text',Tx(453)]],'modern', k => paint(k), Tx(454)));
  s.body.innerHTML = `<div class="pair"><div><div class="tag"${Tx(455)}"pe-stack"></div></div><div><div class="tag"${Tx(456)}"gd-stack"></div></div></div><p class="small" style="margin:10px 0 0"${Tx(457)}`;
  const pe=$('.pe-stack',s.body), gd=$('.gd-stack',s.body);
  function paint(k){ const on=envs[k];
    pe.innerHTML = layers.map((l,i)=>[l,i]).reverse().map(([l,i]) => `<div style="padding:7px 10px;margin:4px 0;border-radius:var(--r);border:1px solid ${on[i]?'var(--good)':'var(--line)'};background:${on[i]?'var(--good-bg)':'transparent'};opacity:${on[i]?1:.45};font-size:12.5px"><b>${l[0]}</b> · ${l[1]} ${i===0?Tx(458):''}</div>`).join('');
    gd.innerHTML = layers.map((l,i)=>[l,i]).reverse().map(([l,i]) => `<div style="padding:7px 10px;margin:4px 0;border-radius:var(--r);border:1px solid ${on[i]?'var(--good)':'var(--warn)'};background:${on[i]?'var(--good-bg)':'var(--warn-bg)'};font-size:12.5px"><b>${l[0]}</b> · ${on[i]?l[1]:Tx(459)} ${i===3?Tx(460):''}</div>`).join(''); }
  paint('modern');
};

DEMOS.localfirst = root => {
  const s = shell(root, Tx(461));
  let mode='local'; s.add(seg([['cloud',Tx(462)],['local',Tx(463)]],'local', v => { mode=v; paint(); }, Tx(464)));
  s.body.innerHTML = `<div class="lf-grid"><div class="lf-dev" data-d="0"></div><div class="lf-cloud"${Tx(465)}"srv mono"${Tx(466)}"lf-dev" data-d="1"></div></div><p class="small" style="margin:8px 0 0"${Tx(467)}`;
  const server = new Map(); let seq=0;
  const devs = [0,1].map(i => ({name:i?Tx(468):Tx(469), online:true, notes:new Map(), pend:new Set(), el:$(`[data-d="${i}"]`, s.body)}));
  function sync(d){ if(!d.online) return; setTimeout(() => { if(!d.online) return; d.notes.forEach((v,k)=>server.set(k,v)); d.pend.clear(); devs.forEach(o => { if(o.online) server.forEach((v,k)=>o.notes.set(k,v)); }); paint(); }, 450); }
  function add(d, inp){ const t=inp.value.trim()||(Tx(470)+(++seq)); inp.value='';
    if(mode==='cloud'){ if(!d.online){ toast(d.el,Tx(471)); return; } const id=d.name+Date.now(); server.set(id,t); setTimeout(()=>{ devs.forEach(o=>{ if(o.online) server.forEach((v,k)=>o.notes.set(k,v)); }); paint(); }, 600); d.el.querySelector('.st').innerHTML=Tx(472); return; }
    const id=d.name+Date.now()+Math.random(); d.notes.set(id,t); d.pend.add(id); paint(); sync(d); }
  function paint(){ devs.forEach(d => { d.el.innerHTML = `<div class="row" style="justify-content:space-between"><b>${d.name}</b><label class="chk net"><input type="checkbox" ${d.online?'checked':''}${Tx(473)}
      <div class="row" style="margin-top:6px;flex-wrap:nowrap"><input class="field" style="padding:4px 8px;font-size:12.5px" placeholder="${Tx(474)}" aria-label="${Tx(475,d.name)}"><button class="btn sm"${Tx(476)}
      <ul>${[...d.notes].map(([k,v])=>`<li class="${d.pend.has(k)?'pend':''}">${v.replace(/</g,'&lt;')}${d.pend.has(k)?Tx(477):''}</li>`).join('')}</ul><div class="st small"></div>`;
      const inp=$('.field',d.el); $('.btn',d.el).onclick=()=>add(d,inp); inp.onkeydown=e=>{ if(e.key==='Enter') add(d,inp); };
      $('input[type=checkbox]',d.el).onchange = e => { d.online=e.target.checked; if(d.online) sync(d); paint(); }; });
    $('.srv',s.body).textContent = nNotes(server.size); }
  paint();
};

DEMOS.offline = root => {
  const s = shell(root, Tx(478));
  let online=true; s.add(chk(Tx(479), true, v => { online=v; if(v) flush(); }));
  s.body.innerHTML = pairHTML(Tx(480), Tx(481), () => `<div class="mini-app" style="height:112px;padding:8px"><div class="msgs"></div></div><div class="row" style="margin-top:8px;flex-wrap:nowrap"><input class="field" placeholder="${Tx(482)}" aria-label="${Tx(483)}"><button class="btn primary"${Tx(484)}`);
  const queues=[];
  $$('.panel', s.body).forEach(p => { const good=p.dataset.side==='good', msgs=$('.msgs',p), inp=$('input',p), b=$('button',p); const q=[];
    const addMsg = (t, st) => { const el=h(`<div style="text-align:right;margin:4px 0"><span style="display:inline-block;background:var(--surface2);padding:4px 10px;border-radius:var(--r)"></span> <span class="small st"></span></div>`); el.firstElementChild.textContent=t; $('.st',el).innerHTML=st; msgs.appendChild(el); return el; };
    const send = () => { const t=inp.value.trim()||Tx(485); inp.value='';
      if(online){ addMsg(t,Tx(486)); return; }
      if(!good){ inp.value=''; toast(p,Tx(487)); return; }
      const el=addMsg(t,Tx(488)); q.push(el); };
    b.onclick=send; inp.onkeydown=e=>{ if(e.key==='Enter') send(); };
    queues.push(() => { q.splice(0).forEach((el,i) => setTimeout(()=>{ $('.st',el).innerHTML=Tx(489); }, 300+i*200)); });
  });
  function flush(){ queues.forEach(f=>f()); }
};

DEMOS.idempotency = root => {
  const s = shell(root, Tx(490));
  let lose=true; s.add(chk(Tx(491), true, v => lose=v));
  s.add(btn(Tx(492)+money(1)+')', () => pay(), 'primary')); s.add(btn(Tx(493), () => reset()));
  s.body.innerHTML = pairHTML(Tx(494), Tx(495), () => `<div class="idem-log"></div><div class="readout"></div>`);
  const P = $$('.panel', s.body).map(p => ({good:p.dataset.side==='good', log:$('.idem-log',p), ro:$('.readout',p), charges:0, seen:new Map()}));
  const line = (P_, cls, t) => { P_.log.insertAdjacentHTML('beforeend', `<div class="${cls}">${t}</div>`); P_.log.scrollTop=1e9; };
  const paintRo = P_ => P_.ro.innerHTML = `${Tx(496)}"${P_.charges>1?'no':'ok'}"${Tx(497,money(P_.charges),P_.charges)}`;
  function reset(){ P.forEach(x => { x.log.innerHTML=''; x.charges=0; x.seen.clear(); paintRo(x); }); }
  async function pay(){ const key = 'k_'+Math.random().toString(36).slice(2,7);
    for(const x of P){ (async () => {
      const req = async (attempt) => { line(x,'s', `→ POST /pay ${x.good?`Idempotency-Key: ${key}`:''} ${attempt>1?Tx(498):''}`); await sleep(500);
        if(x.good && x.seen.has(key)){ line(x,'o', `${Tx(499)}`); }
        else { x.charges++; if(x.good) x.seen.set(key,'ok'); line(x, x.charges>1&&!x.good?'x':'', `${Tx(500,money(1),x.charges)}`); paintRo(x); }
        await sleep(300); return !(lose && attempt===1); };
      const ok1 = await req(1);
      if(!ok1){ line(x,'x',Tx(501)); await sleep(500); await req(2); }
      line(x,'o',Tx(502));
    })(); }
  }
  reset();
};

DEMOS.race = root => {
  const s = shell(root, Tx(503));
  s.add(btn(Tx(504), () => auto(), 'primary'));
  s.body.innerHTML = `<input class="field" placeholder="${Tx(505)}" aria-label="${Tx(506)}">` + pairHTML(Tx(507), Tx(508), () => `<div class="rc-res">-</div>`) + `<div class="rc-tl" aria-label="${Tx(509)}"></div><div class="small"${Tx(510)}`;
  const inp=$('input',s.body), [bad,good]=$$('.rc-res',s.body), tl=$('.rc-tl',s.body); let latest=0, t0=0, lane=0;
  function query(q){ if(!q){ return; } const id=++latest; if(!t0||performance.now()-t0>6000){ t0=performance.now(); tl.innerHTML=''; lane=0; }
    const lat = Math.max(250, 1700 - q.length*450) + Math.random()*150; const start=performance.now()-t0;
    const bar=h(`<div class="rc-bar"></div>`); bar.textContent = `‘${q}’`; bar.style.top=(6+(lane++%4)*19)+'px'; bar.style.left=(start/60)+'%'; bar.style.width=(lat/60)+'%'; tl.appendChild(bar);
    setTimeout(() => { bar.classList.add('done'); const stale = id!==latest;
      bad.textContent = `${Tx(511,q,q.length*7)}`; bad.className = 'rc-res ' + (q!==inp.value?'wrong':'right');
      if(!stale){ good.textContent = `${Tx(512,q,q.length*7)}`; good.className='rc-res right'; } else { bar.textContent += Tx(513); }
      if(q!==inp.value) bar.style.background='var(--bad-bg)'; }, lat); }
  inp.oninput = () => query(inp.value);
  async function auto(){ inp.value=''; for(const q of ['a','ab','abc']){ inp.value=q; query(q); await sleep(180); } }
};

DEMOS.eventual = root => {
  const s = shell(root, Tx(514));
  s.add(btn(Tx(515), () => write(0))); s.add(btn(Tx(516), () => write(1))); s.add(btn(Tx(517), () => write(2))); s.add(btn(Tx(518), () => { write(0); write(2); }));
  s.body.innerHTML = `<div class="ec-stage"><svg aria-hidden="true"><line x1="20%" y1="22%" x2="80%" y2="22%"/><line x1="20%" y1="22%" x2="50%" y2="80%"/><line x1="80%" y1="22%" x2="50%" y2="80%"/></svg></div><div class="readout"></div>`;
  const st=$('.ec-stage',s.body), ro=$('.readout',s.body); const pos=[[20,22],[80,22],[50,80]]; let clock=0, inflight=0;
  const R = pos.map((p,i) => { const el=h(`<div class="ec-node same"><span>${'ABC'[i]}</span><b>0</b><span class="small mono">v0</span></div>`); el.style.left=p[0]+'%'; el.style.top=p[1]+'%'; st.appendChild(el); return {el, v:0, ver:0, by:''}; });
  const paint = () => { const same = R.every(r => r.v===R[0].v) && inflight===0; R.forEach(r => { $('b',r.el).textContent=r.v; $('.small',r.el).textContent='v'+r.ver; r.el.classList.toggle('diff', !R.every(x=>x.v===r.v)); r.el.classList.toggle('same', same); });
    ro.innerHTML = same ? Tx(519) : `<b style="color:var(--warn)"${Tx(520,inflight)}`; };
  function write(i){ const r=R[i]; r.v = Math.floor(Math.random()*90)+10; r.ver = ++clock; r.by=i; paint();
    R.forEach((o,j) => { if(j===i) return; const delay=500+Math.random()*1600; inflight++; const msg={v:r.v,ver:r.ver};
      const dot=h('<div class="ec-dot"></div>'); st.appendChild(dot); const a=pos[i], b=pos[j];
      dot.animate([{left:a[0]+'%',top:a[1]+'%'},{left:b[0]+'%',top:b[1]+'%'}],{duration:delay,fill:'forwards'});
      setTimeout(() => { dot.remove(); inflight--; if(msg.ver>o.ver){ o.v=msg.v; o.ver=msg.ver; } paint(); }, delay); }); }
  paint();
};

DEMOS.fsm = root => {
  const s = shell(root, Tx(521));
  const T = {idle:{FETCH:'loading'}, loading:{RESOLVE:'success', REJECT:'error'}, success:{RESET:'idle'}, error:{RETRY:'loading', RESET:'idle'}};
  const N = {idle:[70,90], loading:[250,90], success:[450,40], error:[450,150]};
  const E = [['idle','loading','FETCH','M120,90 L198,90'],['loading','success','RESOLVE','M302,80 Q370,40 398,40'],['loading','error','REJECT','M302,100 Q370,150 398,150'],['error','loading','RETRY','M400,160 Q300,190 262,112'],['success','idle','RESET','M420,22 Q240,-20 82,68'],['error','idle','RESET','M440,172 Q200,230 70,112']];
  s.body.innerHTML = `<svg class="svgfig" viewBox="0 0 520 210" role="img" aria-label="${Tx(522)}"><defs><marker id="arrF" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor" style="color:var(--faint)"/></marker></defs>
    ${E.map(([a,b,ev,d],i)=>{ const m=d.match(/-?[\d.]+/g).map(Number); let lx, ly; if(m.length===6){ lx=.25*m[0]+.5*m[2]+.25*m[4]; ly=.25*m[1]+.5*m[3]+.25*m[5]; } else { lx=(m[0]+m[2])/2; ly=(m[1]+m[3])/2; } return `<g class="fsm-edge" data-i="${i}"><path d="${d}" marker-end="url(#arrF)"/><text x="${lx}" y="${ly-4}" text-anchor="middle">${ev}</text></g>`; }).join('')}
    ${Object.entries(N).map(([k,[x,y]])=>`<g class="fsm-node" data-s="${k}"><rect x="${x-50}" y="${y-20}" width="100" height="40"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="600">${k}</text></g>`).join('')}</svg>
    <div class="fsm-ev"></div>
    <div class="box" style="margin:12px 0 0"><b style="font-size:13px"${Tx(523)}"row" style="margin-top:6px"><label class="chk"><input type="checkbox" data-b="isLoading"> isLoading</label><label class="chk"><input type="checkbox" data-b="isError"> isError</label><label class="chk"><input type="checkbox" data-b="isSuccess"> isSuccess</label></div><div class="readout bool"></div></div>`;
  let cur='idle'; const evBox=$('.fsm-ev',s.body);
  const paint = (edge) => { $$('.fsm-node',s.body).forEach(n => n.classList.toggle('on', n.dataset.s===cur)); $$('.fsm-edge',s.body).forEach(e => e.classList.toggle('on', +e.dataset.i===edge));
    evBox.innerHTML=''; ['FETCH','RESOLVE','REJECT','RETRY','RESET'].forEach(ev => { const b=btn(ev, () => { const to=T[cur][ev]; const ei=E.findIndex(x=>x[0]===cur&&x[2]===ev); cur=to; paint(ei); }, 'sm'); b.disabled = !T[cur][ev]; b.classList.add('mono'); evBox.appendChild(b); }); };
  paint(-1);
  const bools=$$('[data-b]',s.body), bro=$('.bool',s.body);
  const bc = () => { const on=bools.filter(b=>b.checked).length; bro.innerHTML = on>1 ? `<b class="no"${Tx(524)}${bools.filter(b=>b.checked).map(b=>b.dataset.b).join(' && ')}${Tx(525)}` : Tx(526); };
  bools.forEach(b => b.onchange=bc); bc();
};
