function rg(label, min, max, step, val, onInput, fmt){
  const l = h(`<label class="rg"><span></span><input type="range"><b></b></label>`);
  const i = $('input', l), o = $('b', l); l.firstElementChild.textContent = label; i.min=min; i.max=max; i.step=step; i.value=val; i.setAttribute('aria-label', label);
  const f = fmt || (v => v); const upd = () => { o.textContent = f(+i.value); onInput(+i.value); }; i.oninput = upd; o.textContent = f(+val); setTimeout(()=>onInput(+val),0); return l;
}
function swatches(list, initial, onPick, label){
  const w = h(`<div class="v2-sw" role="group"></div>`); if(label) w.setAttribute('aria-label', label);
  list.forEach(([name, color], i) => { const b = h(`<button type="button" aria-label="${name}" aria-pressed="${i===initial}"></button>`); b.style.background = color; b.onclick = () => { $$('button', w).forEach(x => x.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true'); onPick(i, color); }; w.appendChild(b); });
  return w;
}
function single(root, hint, html){ const s = shell(root, hint); s.body.innerHTML = html; return s; }
function mkPtr(el, fn){ el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); fn(e.clientX-r.left, e.clientY-r.top, r.width, r.height, e); }); }
const NOMOTION = () => RM;
// procedural scene used by several image demos (draws on a 2D context)
function drawScene(ctx, w, hh){
  const g = ctx.createLinearGradient(0,0,0,hh); g.addColorStop(0,'#fbbf24'); g.addColorStop(.5,'#f472b6'); g.addColorStop(1,'#312e81'); ctx.fillStyle = g; ctx.fillRect(0,0,w,hh);
  ctx.fillStyle='#fde68a'; ctx.beginPath(); ctx.arc(w*.7,hh*.38,hh*.18,0,7); ctx.fill();
  ctx.fillStyle='#1e1b4b'; ctx.beginPath(); ctx.moveTo(0,hh); ctx.lineTo(0,hh*.7); ctx.lineTo(w*.25,hh*.45); ctx.lineTo(w*.45,hh*.72); ctx.lineTo(w*.65,hh*.5); ctx.lineTo(w*.85,hh*.75); ctx.lineTo(w,hh*.6); ctx.lineTo(w,hh); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.9)'; ctx.font='bold '+Math.round(hh*.12)+'px system-ui, sans-serif'; ctx.fillText('SUNSET', w*.06, hh*.2);
}
