// ---------- c21 UX patterns ----------
DEMOS['command-palette'] = root => {
  const s = shell(root, Tx(1534));
  const cmds=[[Tx(1535),'⌘N'],[Tx(1536),'⇧⌘N'],[Tx(1537),'⌥⌘D'],[Tx(1538),'⌘,'],[Tx(1539),''],[Tx(1540),''],[Tx(1541),'?']];
  s.body.innerHTML = `<div class="v2-stage cp-st" tabindex="0" style="border:1px solid var(--line);background:var(--bg)" aria-label="${Tx(1542)}"><div style="padding:14px;font-size:13px"${Tx(1543)}"small" id="cp-last" style="margin-top:8px"${Tx(1544)}"row" style="margin-top:10px"><button class="btn sm cp-open"${Tx(1545)}"small" style="margin-top:10px"${Tx(1546)}"v2-pal"><div class="in" role="dialog" aria-label="${Tx(1547)}"><input class="field cp-in" placeholder="${Tx(1548)}" role="combobox" aria-expanded="true" aria-controls="cp-list"><ul id="cp-list" role="listbox"></ul></div></div></div><div class="readout cp-ro"></div>`;
  $('.cp-st > div',s.body).insertAdjacentHTML('beforeend','<div class="cp-sk" aria-hidden="true"><i style="width:92%"></i><i style="width:74%"></i><i style="width:84%"></i></div>');
  const st=$('.cp-st',s.body), pal=$('.v2-pal',s.body), inp=$('.cp-in',s.body), ul=$('ul',pal), ro=$('.cp-ro',s.body); let sel=0, items=[], keys=0;
  const score=(q,t)=>{ q=q.toLowerCase(); t=t.toLowerCase(); if(!q) return 1; if(t.includes(q)) return 2; let i=0; for(const c of t){ if(c===q[i]) i++; } return i===q.length?1:0; };
  const render=()=>{ items=cmds.filter(c=>score(inp.value,c[0])).sort((a,b)=>score(inp.value,b[0])-score(inp.value,a[0])); sel=Math.min(sel,Math.max(0,items.length-1)); ul.innerHTML=items.map((c,i)=>`<li role="option" id="cp-o${i}" aria-selected="${i===sel}"><span>${c[0]}</span><span class="small" style="color:inherit;opacity:.6">${c[1]}</span></li>`).join('')||Tx(1549); inp.setAttribute('aria-activedescendant',items.length?'cp-o'+sel:''); $$('li',ul).forEach((li,i)=>li.onclick=()=>run(i));
    const cur=ul.children[sel]; if(cur&&items.length){ const ur=ul.getBoundingClientRect(), lr=cur.getBoundingClientRect(); if(lr.top<ur.top) ul.scrollTop-=ur.top-lr.top; else if(lr.bottom>ur.bottom) ul.scrollTop+=lr.bottom-ur.bottom; }  // keep the selected row in view (whole rows)
    ul.parentElement.classList.toggle('more', ul.scrollTop+ul.clientHeight<ul.scrollHeight-1); };
  ul.addEventListener('scroll',()=>ul.parentElement.classList.toggle('more', ul.scrollTop+ul.clientHeight<ul.scrollHeight-1));
  const open=()=>{ pal.classList.add('open'); inp.value=''; sel=0; keys=0; render(); inp.focus(); }, close=()=>{ pal.classList.remove('open'); st.focus(); };
  const run=i=>{ if(!items[i]) return; $('#cp-last',s.body).textContent=Tx(1550)+items[i][0]; ro.textContent=`${Tx(1551,keys)}`; close(); };
  $('.cp-open',s.body).onclick=open;
  st.addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); open(); return; } if(!pal.classList.contains('open')) return; if(e.key==='Escape'){ close(); } else if(e.key==='ArrowDown'){ e.preventDefault(); sel=(sel+1)%Math.max(1,items.length); render(); } else if(e.key==='ArrowUp'){ e.preventDefault(); sel=(sel-1+items.length)%Math.max(1,items.length); render(); } else if(e.key==='Enter'){ e.preventDefault(); run(sel); } });
  inp.addEventListener('input',()=>{ keys=inp.value.length; sel=0; render(); }); pal.addEventListener('click',e=>{ if(e.target===pal) close(); });
};

DEMOS.autocomplete = root => {
  const s = shell(root, Tx(1552));
  const cities=[Tx(1553),Tx(1554),Tx(1555),Tx(1556),Tx(1557),Tx(1558),Tx(1559),Tx(1560),Tx(1561),Tx(1562),Tx(1563),Tx(1564),Tx(1565),Tx(1566),Tx(1567),Tx(1568),Tx(1569),Tx(1570),Tx(1571),Tx(1572)];
  s.body.innerHTML = pairHTML(Tx(1573), Tx(1574), side=>`<div class="v2-ac" style="position:relative"><label class="small" for="ac-${side}"${Tx(1575)}"ac-${side}" class="field ac-${side}" placeholder="${side==='good'?Tx(1576):Tx(1577)}" autocomplete="off" ${side==='good'?'role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="acl"':''}>${side==='good'?'<ul id="acl" role="listbox" hidden></ul>':''}</div><div class="readout ac-ro-${side}"></div>`);
  $$('.panel',s.body).forEach(p=>p.classList.add('ac-panel'));
  let keysBad=0, keysGood=0; $('.ac-bad',s.body).oninput=e=>{ keysBad=e.target.value.length; $('.ac-ro-bad',s.body).textContent=`${Tx(1578,keysBad)}`; };
  const inp=$('.ac-good',s.body), ul=$('#acl',s.body), ro=$('.ac-ro-good',s.body); let sel=-1, list=[];
  const esc=t=>t.replace(/[<>&]/g,''); const render=()=>{ const q=inp.value.trim(); list=q?cities.filter(c=>c.includes(q)).slice(0,4):[]; ul.hidden=!list.length; inp.setAttribute('aria-expanded',String(!!list.length)); ul.innerHTML=list.map((c,i)=>`<li role="option" id="aco${i}" aria-selected="${i===sel}">${esc(c).replace(q,m=>`<mark>${m}</mark>`)}</li>`).join(''); inp.setAttribute('aria-activedescendant',sel>=0?'aco'+sel:''); $$('li',ul).forEach((li,i)=>li.onpointerdown=e=>{ e.preventDefault(); pick(i); }); };
  const pick=i=>{ inp.value=list[i]; ro.textContent=`${Tx(1579,list[i],keysGood)}`; sel=-1; ul.hidden=true; inp.setAttribute('aria-expanded','false'); };
  inp.addEventListener('input',()=>{ keysGood=inp.value.length; sel=-1; render(); }); inp.addEventListener('keydown',e=>{ if(e.key==='ArrowDown'){ e.preventDefault(); sel=(sel+1)%Math.max(1,list.length); render(); } else if(e.key==='ArrowUp'){ e.preventDefault(); sel=(sel-1+list.length)%Math.max(1,list.length); render(); } else if(e.key==='Enter'&&sel>=0){ e.preventDefault(); pick(sel); } else if(e.key==='Escape'){ ul.hidden=true; sel=-1; } }); inp.addEventListener('blur',()=>setTimeout(()=>{ ul.hidden=true; },120));
};

DEMOS.debounce = root => {
  const s = shell(root, Tx(1580));
  let wait=300; const SPAN=6000;
  s.body.innerHTML = `<input class="field db-in" placeholder="${Tx(1581)}" aria-label="${Tx(1582)}"><div class="pair" style="margin-top:10px"><div class="readout db-r1"></div><div class="readout db-r2"></div></div><svg class="svgfig db-svg" viewBox="0 0 600 130" role="img" aria-label="${Tx(1583)}"></svg><p class="small" style="margin:4px 0 0"${Tx(1584)}`;
  const inp=$('.db-in',s.body), svg=$('.db-svg',s.body), r1=$('.db-r1',s.body), r2=$('.db-r2',s.body); let keys=[], raw=[], deb=[], t0=0, timer=0, nRaw=0, nDeb=0;
  const now=()=>performance.now();
  const draw=()=>{ const X=t=>20+Math.min(560,(t/SPAN)*560); let h_=`<line x1="20" y1="30" x2="580" y2="30" style="stroke:var(--line2)"/><line x1="20" y1="70" x2="580" y2="70" style="stroke:var(--line2)"/><line x1="20" y1="110" x2="580" y2="110" style="stroke:var(--line2)"/><text x="22" y="24" font-size="10" style="fill:var(--muted)"${Tx(1585)}"22" y="64" font-size="10" style="fill:var(--muted)"${Tx(1586)}"22" y="104" font-size="10" style="fill:var(--muted)"${Tx(1587,wait)}`;
    keys.forEach(t=>h_+=`<rect x="${X(t)}" y="18" width="3" height="12" style="fill:var(--fg)"/>`); raw.forEach(t=>h_+=`<circle cx="${X(t)}" cy="70" r="4.5" style="fill:var(--bad)"/>`); deb.forEach(t=>h_+=`<circle cx="${X(t)}" cy="110" r="6" style="fill:var(--good)"/>`); svg.innerHTML=h_; r1.innerHTML=`${Tx(1588)}"no"${Tx(1589,nRaw)}`; r2.innerHTML=`${Tx(1590,wait)}"ok"${Tx(1591,nDeb)}`; };
  const key=()=>{ const t=now(); if(!t0||t-t0>SPAN){ t0=t; keys=[];raw=[];deb=[]; nRaw=0; nDeb=0; } const rel=t-t0; keys.push(rel); raw.push(rel); nRaw++; clearTimeout(timer); timer=setTimeout(()=>{ const r=now()-t0; deb.push(r); nDeb++; draw(); },wait); draw(); };
  inp.addEventListener('input',key); s.add(btn(Tx(1592),async()=>{ inp.value=''; for(const ch of Tx(1593)){ inp.value+=ch; key(); await sleep(110); } },'primary')); s.add(rg(Tx(1594),100,800,50,300,v=>{wait=v;draw();},v=>v+'ms')); draw();
};

DEMOS['inline-editing'] = root => {
  const s = shell(root, Tx(1595));
  s.body.innerHTML = pairHTML(Tx(1596), Tx(1597), side=>side==='bad'?`<div class="ie-bad" style="min-height:96px"><div class="ie-view"><b class="ie-t"${Tx(1598)}"btn sm ie-e"${Tx(1599)}"ie-form" hidden><input class="field ie-i" aria-label="${Tx(1600)}"><div class="row" style="margin-top:8px"><button class="btn primary sm ie-s"${Tx(1601)}"btn sm ie-c"${Tx(1602)}"readout"></div>`:`<div class="ie-good" style="min-height:96px"><button class="ie-v" style="background:none;border:1px dashed var(--line2);border-radius:var(--r);padding:4px 8px;font:700 15px var(--sans);color:inherit;cursor:text" aria-label="${Tx(1603)}"${Tx(1604)}"readout"></div>`);
  const bad=$('.ie-bad',s.body), ro=$$('.readout',s.body); let cb=0, cg=0;
  $('.ie-e',bad).onclick=()=>{ $('.ie-view',bad).hidden=true; $('.ie-form',bad).hidden=false; $('.ie-i',bad).value=$('.ie-t',bad).textContent; $('.ie-i',bad).focus(); cb=1; ro[0].textContent=Tx(1605); };
  const sv=()=>{ $('.ie-t',bad).textContent=$('.ie-i',bad).value||Tx(1606); $('.ie-view',bad).hidden=false; $('.ie-form',bad).hidden=true; ro[0].textContent=`${Tx(1607,cb+1)}`; }; $('.ie-s',bad).onclick=sv; $('.ie-c',bad).onclick=()=>{ $('.ie-view',bad).hidden=false; $('.ie-form',bad).hidden=true; }; $('.ie-i',bad).onkeydown=e=>{ if(e.key==='Enter') sv(); };
  const g=$('.ie-good',s.body); const edit=()=>{ const v=$('.ie-v',g); const old=v.textContent; const i=document.createElement('input'); i.className='field'; i.style.cssText='font:700 15px var(--sans);width:100%'; i.value=old; i.setAttribute('aria-label',Tx(1608)); v.replaceWith(i); i.focus(); i.select(); let done=false; const fin=save=>{ if(done) return; done=true; const b=document.createElement('button'); b.className='ie-v'; b.style.cssText='background:none;border:1px dashed var(--line2);border-radius:var(--r);padding:4px 8px;font:700 15px var(--sans);color:inherit;cursor:text'; b.textContent=save?(i.value||old):old; b.setAttribute('aria-label',b.textContent+Tx(1609)); i.replaceWith(b); b.onclick=edit; if(save){ ro[1].textContent=Tx(1610); } else ro[1].textContent=Tx(1611); b.focus(); }; i.onkeydown=e=>{ if(e.key==='Enter') fin(true); if(e.key==='Escape') fin(false); }; i.onblur=()=>fin(true); }; $('.ie-v',g).onclick=edit;
};

DEMOS['undo-pattern'] = root => {
  const s = shell(root, Tx(1612));
  const mk=side=>`<div class="up-${side}" style="position:relative"><ul style="list-style:none;margin:0;padding:0" class="up-l"></ul><div class="up-confirm" hidden style="position:absolute;inset:0;background:rgba(0,0,0,.35);align-items:center;justify-content:center"><div style="background:var(--bg);border:1px solid var(--line2);border-radius:var(--r);padding:12px;font-size:13px"${Tx(1613)}"row" style="margin-top:8px"><button class="btn sm up-n"${Tx(1614)}"btn primary sm up-y"${Tx(1615)}"up-snack" hidden style="position:absolute;left:8px;right:8px;bottom:8px;background:var(--primary);color:var(--on-primary);border-radius:var(--r);padding:8px 12px;font-size:13px;justify-content:space-between;align-items:center"${Tx(1616)}"btn sm up-u" style="background:transparent;color:inherit;border-color:currentColor"${Tx(1617)}"readout"></div>`;
  s.body.innerHTML = pairHTML(Tx(1618), Tx(1619), mk);
  $$('.panel',s.body).forEach(p=>{ const good=p.dataset.side==='good', box=$('div[class^=up-]',p), l=$('.up-l',box), ro=$('.readout',p); let items=[Tx(1620),Tx(1621),Tx(1622),Tx(1623)], clicks=0, pending=null, timer=0;
    const paint=()=>{ l.innerHTML=items.map((t,i)=>`<li class="v2-li" style="display:flex;justify-content:space-between;align-items:center">${t}<button class="btn sm up-d" data-i="${i}"${Tx(1624)}`).join(''); $$('.up-d',l).forEach(b=>b.onclick=()=>del(+b.dataset.i)); };
    const del=i=>{ if(!good){ pending=i; $('.up-confirm',box).hidden=false; $('.up-confirm',box).style.display='flex'; return; } const [it]=items.splice(i,1); pending={it,i}; paint(); const sn=$('.up-snack',box); sn.hidden=false; sn.style.display='flex'; clearTimeout(timer); timer=setTimeout(()=>{ sn.hidden=true; sn.style.display='none'; pending=null; },5000); };
    if(!good){ $('.up-y',box).onclick=()=>{ items.splice(pending,1); $('.up-confirm',box).hidden=true; $('.up-confirm',box).style.display='none'; paint(); ro.textContent=Tx(1625); }; $('.up-n',box).onclick=()=>{ $('.up-confirm',box).hidden=true; $('.up-confirm',box).style.display='none'; }; }
    else { $('.up-u',box).onclick=()=>{ if(!pending) return; items.splice(pending.i,0,pending.it); pending=null; clearTimeout(timer); $('.up-snack',box).style.display='none'; paint(); ro.textContent=Tx(1626); }; ro.textContent=Tx(1627); }
    $('.up-confirm',box).style.display='none'; $('.up-snack',box).style.display='none'; paint(); });
};

DEMOS['long-press'] = root => {
  const s = shell(root, Tx(1628));
  let ms=800;
  s.body.innerHTML = pairHTML(Tx(1629), Tx(1630), side=>`<div class="v2-center" style="gap:12px;height:100px;background:var(--surface);border-radius:var(--r)"><div style="position:relative;width:64px;height:64px"><svg class="v2-ring lp-r-${side}" viewBox="0 0 64 64" style="position:absolute;inset:0;${side==='bad'?'display:none':''}"><circle cx="32" cy="32" r="28" fill="none" style="stroke:var(--line2)" stroke-width="4"/><circle class="lp-p" cx="32" cy="32" r="28" fill="none" style="stroke:var(--bad)" stroke-width="4" stroke-dasharray="175.9" stroke-dashoffset="175.9"/></svg><button class="lp-${side}" aria-label="${Tx(1631)}" style="position:absolute;inset:8px;border-radius:50%;border:0;background:var(--primary);color:var(--on-primary);cursor:pointer;touch-action:none;font-size:18px">🗑</button></div>${side==='good'?Tx(1632):''}</div><div class="readout"></div>`);
  $$('.panel',s.body).forEach(p=>{ const good=p.dataset.side==='good', b=$('.lp-'+p.dataset.side,p), pr=$('.lp-p',p), ro=$('.readout',p); let t0=0, raf=0, held=false, fired=false; const fire=()=>{ fired=true; ro.innerHTML=Tx(1633); try{ navigator.vibrate&&navigator.vibrate(20); }catch(e){} };
    const frame=()=>{ if(!held) return; const k=Math.min(1,(performance.now()-t0)/ms); if(good) pr.style.strokeDashoffset=175.9*(1-k); if(k>=1&&!fired){ fire(); return; } raf=requestAnimationFrame(frame); };
    b.addEventListener('pointerdown',e=>{ e.preventDefault(); b.setPointerCapture(e.pointerId); held=true; fired=false; t0=performance.now(); ro.textContent=good?Tx(1634):Tx(1635); if(!good){ setTimeout(()=>{ if(held&&!fired) fire(); },ms); } else raf=requestAnimationFrame(frame); });
    const end=cancel=>{ if(!held) return; held=false; cancelAnimationFrame(raf); if(good) pr.style.strokeDashoffset=175.9; if(!fired) ro.innerHTML= good?Tx(1636):Tx(1637); };
    b.addEventListener('pointerup',()=>end()); b.addEventListener('pointercancel',()=>end(true));
    b.addEventListener('pointerleave',e=>{ if(good&&held){ const r=b.getBoundingClientRect(); if(e.clientX<r.left-20||e.clientX>r.right+20||e.clientY<r.top-20||e.clientY>r.bottom+20) end(true); } });
    b.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&!e.repeat){ held=true; fired=false; t0=performance.now(); if(good) raf=requestAnimationFrame(frame); else setTimeout(()=>{ if(held&&!fired) fire(); },ms); } }); b.addEventListener('keyup',()=>end());
    const alt=$('.lp-alt',p); if(alt) alt.onclick=()=>{ ro.innerHTML=Tx(1638); };
  });
  s.add(rg(Tx(1639),300,1500,100,800,v=>{ms=v;},v=>v+'ms'));
};

DEMOS['swipe-actions'] = root => {
  const s = shell(root, Tx(1640));
  const names=[Tx(1641),Tx(1642),Tx(1643),Tx(1644)];
  s.body.innerHTML = pairHTML(Tx(1645), Tx(1646), side=>`<div class="v2-box sw-${side}">${names.map(n=>`<div class="v2-swrow"><div class="acts"><button style="background:#f59e0b" data-a="${Tx(1647)}"${Tx(1648)}"background:#dc2626" data-a="${Tx(1649)}"${Tx(1650)}"fg">${n}${side==='good'?'<button class="btn sm sw-m" style="margin-left:auto" aria-label="'+n+Tx(1651):''}</div></div>`).join('')}</div><div class="readout"></div>`);
  $$('.panel',s.body).forEach(p=>{ const ro=$('.readout',p); $$('.v2-swrow',p).forEach(row=>{ const fg=$('.fg',row); let x=0,start=null,sx=0,axis=null; const set=(v,anim)=>{ x=v; fg.style.transition=anim?'transform .22s cubic-bezier(.2,.8,.2,1)':'none'; fg.style.transform=`translateX(${v}px)`; };
    row.addEventListener('pointerdown',e=>{ if(e.target.closest('button')) return; start={x:e.clientX,y:e.clientY}; sx=x; axis=null; });
    row.addEventListener('pointermove',e=>{ if(!start) return; const dx=e.clientX-start.x, dy=e.clientY-start.y; if(!axis&&Math.hypot(dx,dy)>6){ axis=Math.abs(dx)>Math.abs(dy)?'x':'y'; if(axis==='x') row.setPointerCapture(e.pointerId); } if(axis==='x'){ const w=row.clientWidth; set(clamp(sx+dx,-w*.9,0),false); } });
    const end=()=>{ if(!start) return; start=null; const w=row.clientWidth; if(x<-w*.6){ set(-w,true); setTimeout(()=>{ row.remove(); ro.textContent=Tx(1652); },200); } else if(x<-70){ set(-140,true); } else set(0,true); };
    row.addEventListener('pointerup',end); row.addEventListener('pointercancel',end);
    $$('.acts button',row).forEach(b=>b.onclick=()=>{ ro.textContent=b.dataset.a+Tx(1653); row.style.opacity=.4; set(0,true); });
    const m=$('.sw-m',row); if(m) m.onclick=()=>{ set(x<-70?0:-140,true); ro.textContent=Tx(1654); };
  }); });
};
