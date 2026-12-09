window.__errors = [];
function __logErr(msg){ window.__errors.push(String(msg)); const p=document.getElementById('__errlog'); if(p) p.textContent = window.__errors.join('\n'); }
window.addEventListener('error', e => __logErr('ERR ' + e.message + ' @' + (e.lineno||'') ));
window.addEventListener('unhandledrejection', e => __logErr('REJ ' + (e.reason && e.reason.message || e.reason)));

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEMOS = {};
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const lerp = (a,b,t) => a + (b-a)*t;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function h(html){ const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; }
function css(name){ return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
function toast(parent, text){ const t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.textContent=text; parent.appendChild(t); setTimeout(()=>t.remove(), 2700); }

// Build demo shell: bar with label/hint + controls, body.
function shell(root, hint){
  root.innerHTML = '';
  const bar = h(`<div class="demo-bar"><span class="lbl"${Tx(184)}"hint"></span></div>`);
  bar.querySelector('.hint').innerHTML = hint || '';
  const body = h(`<div class="demo-body"></div>`);
  root.append(bar, body);
  return {bar, body, add(el){ bar.appendChild(el); return el; }};
}
function seg(options, initial, onChange, label){
  const s = h(`<div class="seg" role="group"></div>`);
  if(label) s.setAttribute('aria-label', label);
  options.forEach(([v, text]) => {
    const b = h(`<button type="button"></button>`); b.textContent = text;
    b.setAttribute('aria-pressed', String(v===initial));
    b.onclick = () => { $$('button', s).forEach(x => x.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true'); onChange(v); };
    s.appendChild(b);
  });
  return s;
}
function chk(text, checked, onChange){
  const l = h(`<label class="chk"><input type="checkbox"><span></span></label>`);
  l.querySelector('span').textContent = text;
  const i = l.querySelector('input'); i.checked = !!checked; i.onchange = () => onChange(i.checked);
  return l;
}
function btn(text, onClick, cls=''){ const b = h(`<button type="button" class="btn ${cls}"></button>`); b.textContent = text; b.onclick = onClick; return b; }
function pairHTML(badLabel, goodLabel, inner){
  return `<div class="pair"><div class="panel" data-side="bad"><div class="tag bad">${badLabel}</div>${inner('bad')}</div><div class="panel" data-side="good"><div class="tag good">${goodLabel}</div>${inner('good')}</div></div>`;
}
// rAF loop that runs only while visible and "wanted" (autostart unless reduced motion).
function makeLoop(root, step, {auto=!RM}={}){
  let raf=0, last=0, running=false, visible=false, wanted=auto; const listeners=[];
  function frame(t){ if(!running) return; const dt=Math.min(0.05, Math.max(0,(t-last)/1000)); last=t; try{ step(dt,t); }catch(e){ __logErr('loop '+e.message); running=false; return; } raf=requestAnimationFrame(frame); }
  function update(){ const should = wanted && visible; if(should && !running){ running=true; last=performance.now(); raf=requestAnimationFrame(frame);} else if(!should && running){ running=false; cancelAnimationFrame(raf);} listeners.forEach(f=>f(wanted)); }
  let drawn=false; new IntersectionObserver(es => { visible = es[0].isIntersecting; if(visible && !drawn){ drawn=true; try{ step(0, performance.now()); }catch(e){ __logErr('loop0 '+e.message); } } update(); }).observe(root);
  return { play(){wanted=true;update();}, pause(){wanted=false;update();}, get wanted(){return wanted;}, onChange(f){listeners.push(f); f(wanted);} };
}
function playBtn(loop){
  const b = btn('', () => loop.wanted ? loop.pause() : loop.play());
  loop.onChange(w => { b.textContent = w ? Tx(185) : Tx(186); b.setAttribute('aria-label', w ? Tx(187) : Tx(188)); });
  return b;
}
// interval that only ticks while visible
function visibleInterval(root, fn, ms){
  let id=0; new IntersectionObserver(es => { if(es[0].isIntersecting){ if(!id) id=setInterval(fn, ms);} else { clearInterval(id); id=0; } }).observe(root);
}
// canvas with DPR scaling, logical size w×h
function makeCanvas(w, hgt){
  const c = document.createElement('canvas'); const d = Math.min(2, window.devicePixelRatio||1);
  c.width = w*d; c.height = hgt*d; c.style.aspectRatio = w+'/'+hgt; const ctx = c.getContext('2d'); ctx.scale(d,d);
  return {c, ctx};
}
function localPoint(e, el){ const r = el.getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top, w:r.width, h:r.height}; }
// simple spring integrator
function springStep(s, target, k, c, dt){ const steps = Math.ceil(dt/0.004); const h_ = dt/steps; for(let i=0;i<steps;i++){ const a = -k*(s.x-target) - c*s.v; s.v += a*h_; s.x += s.v*h_; } }
// FLIP helper
function flip(elements, mutate, duration=450){
  const first = new Map(elements.map(e => [e, e.getBoundingClientRect()]));
  mutate();
  elements.forEach(e => { const f=first.get(e), l=e.getBoundingClientRect(); const dx=f.left-l.left, dy=f.top-l.top; if(dx||dy) e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}], {duration, easing:'cubic-bezier(.2,.8,.2,1)'}); });
}
const store = (() => { const mem={}; return {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return mem[k] ?? null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){ mem[k]=v; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){ delete mem[k]; } } }; })();
