// ---------- c16 animation ----------
DEMOS['staggered-animation'] = root => {
  const s = shell(root, Tx(1222));
  let gap=60;
  s.body.innerHTML = pairHTML(Tx(1223), Tx(1224), side => `<div class="sa2-${side}">${Array.from({length:6},(_,i)=>`<div class="v2-li" style="background:var(--surface);border-radius:var(--r);margin-bottom:4px;border:0"${Tx(1225,i+1)}`).join('')}</div><div class="readout"></div>`);
  const run = () => { ['bad','good'].forEach(k => { const items=$$(`.sa2-${k} .v2-li`, s.body); items.forEach((it,i) => { const d = k==='good' ? i*gap : 0; if(RM){ return; } it.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:350,delay:d,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}); }); $$('.readout',s.body)[k==='bad'?0:1].textContent = `${Tx(1226)}${k==='good'?5*gap+350:350}ms`; }); };
  s.add(btn(Tx(1227), run, 'primary')); s.add(rg(Tx(1228),0,200,10,60,v=>{gap=v;},v=>v+'ms')); run();
};

DEMOS.easing = root => {
  const s = shell(root, Tx(1229));
  const curves = [['linear',Tx(1230),'linear',t=>t],['ease-in',Tx(1231),'cubic-bezier(.42,0,1,1)',null],['ease-out',Tx(1232),'cubic-bezier(0,0,.58,1)',null],['ease-in-out',Tx(1233),'cubic-bezier(.42,0,.58,1)',null]];
  const bez=(x1,y1,x2,y2)=>t=>{ let lo=0,hi=1,u=t; for(let i=0;i<30;i++){ u=(lo+hi)/2; const x=3*(1-u)**2*u*x1+3*(1-u)*u*u*x2+u**3; if(x<t) lo=u; else hi=u; } return 3*(1-u)**2*u*y1+3*(1-u)*u*u*y2+u**3; };
  curves[1][3]=bez(.42,0,1,1); curves[2][3]=bez(0,0,.58,1); curves[3][3]=bez(.42,0,.58,1);
  s.body.innerHTML = curves.map(([n,l,css_,f])=>`<div style="display:grid;grid-template-columns:44px 1fr;gap:10px;align-items:center;margin-bottom:6px"><svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true"><rect x="2" y="2" width="36" height="36" style="fill:var(--surface);stroke:var(--line2)"/><path d="${Array.from({length:21},(_,i)=>`${i?'L':'M'}${2+36*i/20},${38-36*f(i/20)}`).join('')}" style="fill:none;stroke:var(--accent);stroke-width:2"/></svg><div class="sp-track" style="margin:0"><span class="lab">${n} · ${l}</span><div class="sp-ball ez" style="left:4%;top:auto;bottom:5px;width:16px;height:16px;margin-left:-8px"></div></div></div>`).join('');
  const balls=$$('.ez',s.body); let dur=1000;
  const run=()=>{ balls.forEach((b,i)=>{ b.animate([{left:'4%'},{left:'96%'}],{duration:dur,easing:curves[i][2],fill:'forwards'}); }); };
  s.add(btn(Tx(1234),run,'primary')); s.add(btn(Tx(1235),()=>balls.forEach(b=>{b.getAnimations().forEach(a=>a.cancel());}))); s.add(rg(Tx(1236),300,2000,100,1000,v=>{dur=v;},v=>v+'ms'));
};

DEMOS['fade-in'] = root => {
  const s = shell(root, Tx(1237));
  let dur=250;
  s.body.innerHTML = pairHTML(Tx(1238), Tx(1239), side => `<div class="v2-center" style="height:90px"><div class="fi-${side}" style="padding:12px 18px;background:var(--primary);color:var(--on-primary);border-radius:var(--r);font-size:13px"${Tx(1240)}"readout"></div>`);
  const run=()=>{ const e=$('.fi-good',s.body); if(!RM) e.animate([{opacity:0},{opacity:1}],{duration:dur,easing:'ease-out'}); $$('.readout',s.body)[1].innerHTML = `${dur}ms ${dur>800?Tx(1241):dur<100?Tx(1242):''}`; const b=$('.fi-bad',s.body); b.style.opacity=0; setTimeout(()=>b.style.opacity=1,0); };
  s.add(btn(Tx(1243),run,'primary')); s.add(rg(Tx(1244),0,2000,50,250,v=>{dur=v;},v=>v+'ms')); run();
};

DEMOS['slide-in'] = root => {
  const s = shell(root, Tx(1245));
  let dir='right';
  s.body.innerHTML = pairHTML(Tx(1246), Tx(1247), side => `<div class="v2-stage" style="height:140px;background:var(--surface)"><div class="si-${side}" style="position:absolute;display:none;padding:10px;background:var(--bg);border:1px solid var(--line2);font-size:12.5px;box-shadow:0 6px 16px rgba(0,0,0,.15)"${Tx(1248)}`);
  const place=(e,d)=>{ Object.assign(e.style,{left:'',right:'',top:'',bottom:'',width:'',height:''}); if(d==='right') Object.assign(e.style,{right:0,top:0,bottom:0,width:'45%'}); if(d==='left') Object.assign(e.style,{left:0,top:0,bottom:0,width:'45%'}); if(d==='bottom') Object.assign(e.style,{left:0,right:0,bottom:0,height:'55%'}); };
  const off={right:'translateX(100%)',left:'translateX(-100%)',bottom:'translateY(100%)'};
  let open=false; const toggle=()=>{ open=!open; const g=$('.si-good',s.body), b=$('.si-bad',s.body); place(g,dir); place(b,dir); b.style.display=open?'block':'none';
    if(open){ g.style.display='block'; if(!RM) g.animate([{transform:off[dir]},{transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'}); } else { const a=RM?null:g.animate([{transform:'none'},{transform:off[dir]}],{duration:220,easing:'ease-in'}); if(a) a.onfinish=()=>{ if(!open) g.style.display='none'; }; else g.style.display='none'; } };
  s.add(btn(Tx(1249),toggle,'primary')); s.add(seg([['right',Tx(1250)],['left',Tx(1251)],['bottom',Tx(1252)]],'right',v=>{dir=v;if(open){open=!open;toggle();}},Tx(1253)));
};

DEMOS['scale-animation'] = root => {
  const s = shell(root, Tx(1254));
  s.body.innerHTML = pairHTML('transform-origin: center', Tx(1255), side => `<div style="position:relative;height:150px;background:var(--surface);border-radius:var(--r)"><button class="btn sc-b" style="position:absolute;right:10px;top:10px"${Tx(1256)}"sc-${side}" style="display:none;position:absolute;right:10px;top:48px;width:130px;background:var(--bg);border:1px solid var(--line2);border-radius:var(--r);box-shadow:0 8px 20px rgba(0,0,0,.15);padding:6px;font-size:13px"><div class="v2-li" style="border:0"${Tx(1257)}"v2-li" style="border:0"${Tx(1258)}"v2-li" style="border:0"${Tx(1259)}`);
  $$('.sc-b', s.body).forEach((b,i) => { const side=i?'good':'bad'; const p=$(`.sc-${side}`, s.body); let open=false; b.onclick=()=>{ open=!open; if(open){ p.style.display='block'; p.style.transformOrigin = side==='good'?'top right':'center'; if(!RM) p.animate([{transform:'scale(.4)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:200,easing:'cubic-bezier(.2,.8,.2,1)'}); } else p.style.display='none'; }; });
};

DEMOS.morphing = root => {
  const s = shell(root, Tx(1260));
  const N=40; const circle=Array.from({length:N},(_,i)=>{ const a=i/N*Math.PI*2-Math.PI/2; return [50+34*Math.cos(a),50+34*Math.sin(a)]; });
  const star=Array.from({length:N},(_,i)=>{ const a=i/N*Math.PI*2-Math.PI/2; const r=(i%8<4)?(i%4===0?42:30):30; const rr=(Math.floor(i/4)%2===0)?42:20; const ti=(i%4)/4; const next=((Math.floor(i/4)+1)%2===0)?42:20; const rad=rr+(next-rr)*ti; return [50+rad*Math.cos(a),50+rad*Math.sin(a)]; });
  const sq=Array.from({length:N},(_,i)=>{ const u=i/N*4, side=Math.floor(u), f=u-side; const p=[[16,16],[84,16],[84,84],[16,84],[16,16]]; return [p[side][0]+(p[side+1][0]-p[side][0])*f, p[side][1]+(p[side+1][1]-p[side][1])*f]; });
  const shapes=[circle,sq,star]; let a=0, t=0;
  s.body.innerHTML = pairHTML(Tx(1261), Tx(1262), side=>`<svg viewBox="0 0 100 100" style="width:100%;max-width:150px;display:block;margin:0 auto" aria-hidden="true"><path class="mo-${side}-a" style="fill:#6366f1"/><path class="mo-${side}-b" style="fill:#ec4899"/></svg>`);
  const pathOf=pts=>'M'+pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
  const A=()=>shapes[a], B=()=>shapes[(a+1)%3];
  const paint=()=>{ const pts=A().map((p,i)=>[p[0]+(B()[i][0]-p[0])*t,p[1]+(B()[i][1]-p[1])*t]); $('.mo-good-a',s.body).setAttribute('d',pathOf(pts)); $('.mo-good-b',s.body).setAttribute('d',''); $('.mo-bad-a',s.body).setAttribute('d',pathOf(A())); $('.mo-bad-a',s.body).style.opacity=1-t; $('.mo-bad-b',s.body).setAttribute('d',pathOf(B())); $('.mo-bad-b',s.body).style.opacity=t; };
  const sl=h(Tx(1263)); const inp=$('input',sl); inp.oninput=()=>{ t=+inp.value; $('b',sl).textContent=Math.round(t*100)+'%'; paint(); };
  s.add(sl); s.add(btn(Tx(1264),()=>{ let from=t, st=performance.now(); const to = t<0.5? 1:0; const step=now=>{ const k=Math.min(1,(now-st)/(RM?1:600)); const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; t=from+(to-from)*e; inp.value=t; $('b',sl).textContent=Math.round(t*100)+'%'; paint(); if(k<1) requestAnimationFrame(step); else if(t>=1){ a=(a+1)%3; t=0; inp.value=0; paint(); } }; requestAnimationFrame(step); },'primary')); paint();
};

DEMOS['shared-element-transition'] = root => {
  const s = shell(root, Tx(1265));
  const cols=['#ef4444','#f59e0b','#10b981','#3b82f6'];
  s.body.innerHTML = pairHTML(Tx(1266), Tx(1267), side => `<div class="se-wrap v2-stage" data-side="${side}" style="height:190px;background:var(--surface)"><div class="se-list" style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:8px">${cols.map((c,i)=>`<button class="se-th" data-i="${i}" style="height:70px;border:0;border-radius:var(--r);background:${c};cursor:pointer;color:#fff;font:600 12px var(--sans);text-align:left;padding:8px;"${Tx(1268,i+1)}`).join('')}</div><div class="se-det" style="position:absolute;inset:0;background:var(--bg);display:none;padding:10px"><button class="btn sm se-x"${Tx(1269)}"se-big" style="height:100px;border-radius:var(--r);margin:10px 0 8px"></div><b style="font-size:13px"${Tx(1270)}`);
  $$('.se-wrap', s.body).forEach(w => { const good=w.dataset.side==='good', det=$('.se-det',w), big=$('.se-big',w); let cur=null;
    $$('.se-th',w).forEach(b => b.onclick = () => { cur=b; big.style.background=b.style.background; det.style.display='block'; $('.se-x',w).focus(); if(good && !RM){ const f=b.getBoundingClientRect(); const l=big.getBoundingClientRect(); big.animate([{transform:`translate(${f.left-l.left}px,${f.top-l.top}px) scale(${f.width/l.width},${f.height/l.height})`,transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],{duration:400,easing:'cubic-bezier(.2,.8,.2,1)'}); det.animate([{background:'transparent'},{background:'var(--bg)'}],{duration:400}); } else det.animate([{opacity:0},{opacity:1}],{duration:RM?1:200}); });
    $('.se-x',w).onclick = () => { const f=cur.getBoundingClientRect(), l=big.getBoundingClientRect(); const end=()=>{ det.style.display='none'; cur.focus(); }; if(good && !RM){ const a=big.animate([{transform:'none',transformOrigin:'0 0'},{transform:`translate(${f.left-l.left}px,${f.top-l.top}px) scale(${f.width/l.width},${f.height/l.height})`,transformOrigin:'0 0'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'}); a.onfinish=end; } else end(); };
  });
};

DEMOS['flip-animation'] = root => {
  const s = shell(root, Tx(1271));
  s.body.innerHTML = `<div class="steps" id="fl-steps"><span class="hot" data-s="0"${Tx(1272)}"arr">→</span><span data-s="1"${Tx(1273)}"arr">→</span><span data-s="2"${Tx(1274)}"arr">→</span><span data-s="3"${Tx(1275)}
   <div class="v2-stage" style="height:140px;background:var(--surface);margin-top:10px"><div class="fl-first" style="position:absolute;left:12px;top:12px;width:50px;height:50px;border:2px dashed var(--faint);border-radius:var(--r);display:none"></div><div class="fl-last" style="position:absolute;right:12px;bottom:12px;width:90px;height:60px;border:2px dashed var(--bad);border-radius:var(--r);display:none"></div><div class="fl-box" style="position:absolute;left:12px;top:12px;width:50px;height:50px;border-radius:var(--r);background:var(--accent)"></div></div><p class="readout fl-msg" style="min-height:3em"></p>`;
  const box=$('.fl-box',s.body), fi=$('.fl-first',s.body), la=$('.fl-last',s.body), msg=$('.fl-msg',s.body), steps=$$('#fl-steps [data-s]',s.body); let st=0; const R=(el)=>{ const r=el.getBoundingClientRect(), p=el.parentNode.getBoundingClientRect(); return {x:Math.round(r.left-p.left),y:Math.round(r.top-p.top),w:Math.round(r.width),h:Math.round(r.height)}; };
  let first,last; const mark=n=>steps.forEach((x,i)=>x.classList.toggle('hot',i===n));
  const reset=()=>{ box.getAnimations().forEach(a=>a.cancel()); Object.assign(box.style,{left:'12px',top:'12px',right:'',bottom:'',width:'50px',height:'50px',transform:'none',transition:'none'}); fi.style.display=la.style.display='none'; msg.textContent=Tx(1276); st=0; mark(0); };
  const next=()=>{ if(st===0){ first=R(box); fi.style.display='block'; msg.innerHTML=`${Tx(1277,first.x,first.y,first.w)}`; st=1; mark(1); } else if(st===1){ Object.assign(box.style,{left:'',top:'',right:'12px',bottom:'12px',width:'90px',height:'60px'}); last=R(box); la.style.display='block'; msg.innerHTML=`${Tx(1278,last.x,last.y,last.w)}`; st=2; mark(2); } else if(st===2){ const dx=first.x-last.x, dy=first.y-last.y, sx=first.w/last.w, sy=first.h/last.h; box.style.transformOrigin='0 0'; box.style.transform=`translate(${dx}px,${dy}px) scale(${sx.toFixed(2)},${sy.toFixed(2)})`; msg.innerHTML=`${Tx(1279,dx,dy,sx.toFixed(2),sy.toFixed(2))}`; st=3; mark(3); } else { box.style.transition=RM?'none':'transform .7s cubic-bezier(.2,.8,.2,1)'; box.style.transform='none'; msg.innerHTML=Tx(1280); st=4; mark(3); } };
  s.add(btn(Tx(1281),next,'primary')); s.add(btn(Tx(1282),()=>{ reset(); setTimeout(()=>{ for(let i=0;i<4;i++) next(); },30); })); s.add(btn(Tx(1283),reset)); reset();
};
