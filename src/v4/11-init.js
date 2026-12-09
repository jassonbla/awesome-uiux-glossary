// ---------- render (language-aware) ----------
(function init(){
  const content = $('#content'), toc = $('#toc'), chips = $('#chips');
  const q = $('#q'), cnt = $('#qcount'), empty = $('#empty');
  const total = TERMS.length;
  const ALL = location.search.includes('all');
  const withLang = (l, fn) => { const o = LANG; LANG = l; try{ return fn(); } finally { LANG = o; } };
  // hidden cross-language search text (stored in data-search, never rendered): ko + en + zh + id + desc/ex in each language
  const blob = t => (t.ko+' '+t.en+' '+(t.zh||'')+' '+t.id+' '+['en','ko','cn'].map(l => withLang(l, () => t.desc+' '+t.ex)).join(' ')).replace(/<[^>]+>/g,' ').toLowerCase();
  const BLOB = {}; TERMS.forEach(t => BLOB[t.id] = blob(t));

  const io = new IntersectionObserver(es => es.forEach(e => { if(!e.isIntersecting) return; io.unobserve(e.target); initDemo(e.target); }), {rootMargin:'600px 0px'});
  const hdr = $('#hdr'), root = document.documentElement;
  let HDR = 57; // sticky header height; deep links and search hits land at HDR + 16
  const measureHdr = () => { HDR = Math.round(hdr.offsetHeight); root.style.setProperty('--hdr-h', HDR+'px'); };
  measureHdr(); new ResizeObserver(measureHdr).observe(hdr);
  const spy = new IntersectionObserver(es => { es.forEach(e => { if(e.isIntersecting){ $$('#toc a, #chips a').forEach(a => { const on = a.getAttribute('href')==='#'+e.target.id; a.classList.toggle('on', on); if(on) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); }); const chip=$(`#chips a[data-c="${e.target.id}"]`); if(chip && chips.offsetParent) chips.scrollTo({left: chip.offsetLeft-16, behavior: RM?'auto':'smooth'}); } }); }, {rootMargin:'-20% 0px -70% 0px'});

  function initDemo(el){ if(el.dataset.ready) return; el.dataset.ready = '1';
    const t = TERMS.find(x => 't-'+x.id === el.closest('.term').id); const f = DEMOS[t.demo];
    if(!f){ el.remove(); __logErr('missing demo '+t.demo); return; }
    try{ f(el, t); fixSvg(el); nameControls(el); }catch(err){ __logErr('demo '+t.demo+': '+err.message+' '+(err.stack||'').split('\n')[1]); el.innerHTML = `<div class="demo-body small">${S('demoerr')}</div>`; } }
  function fixSvg(scope){ $$('svg [fill*="var("], svg [stroke*="var("]', scope).forEach(e => ['fill','stroke'].forEach(a => { const v=e.getAttribute(a); if(v && v.includes('var(')){ e.style.setProperty(a, v); e.removeAttribute(a); } })); }
  window.__fixSvg = fixSvg;
  // Accessible names for controls/graphics the demos create without one (uses the demo's own label text where there is one)
  const hasName = e => e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.getAttribute('title') || (e.labels && e.labels.length);
  const termName = el => { const a = el.closest && el.closest('.term'); const s = a && $('h3 > span', a); return s ? s.textContent.trim() : ''; };
  function nearLabel(i){ for(let p = i.previousElementSibling; p; p = p.previousElementSibling){ const l = p.tagName==='LABEL' ? p : p.querySelector && p.querySelector('label'); if(l){ const c = l.cloneNode(true); c.querySelectorAll('b,.mono').forEach(x => x.remove()); const s = c.textContent.trim(); if(s) return s; } } return ''; }
  function nameControls(scope){ const tn = termName(scope), w = k => (tn ? tn+' · ' : '') + S(k);
    $$('input:not([type=hidden]),textarea,select', scope).forEach(i => { if(!hasName(i)) i.setAttribute('aria-label', i.getAttribute('placeholder') || nearLabel(i) || w('ctlw')); });
    $$('canvas', scope).forEach(c => { if(!c.getAttribute('role') && !hasName(c) && !c.closest('[aria-hidden="true"]')){ c.setAttribute('role','img'); c.setAttribute('aria-label', w('canvasw')); } });
    $$('svg', scope).forEach(s => { if(s.closest('[aria-hidden="true"]') || s.getAttribute('role') || hasName(s) || s.querySelector(':scope > title')) return;
      const host = s.parentElement && s.parentElement.closest('button,a,label'); if(host && host.textContent.trim()) s.setAttribute('aria-hidden','true'); else { s.setAttribute('role','img'); s.setAttribute('aria-label', w('figw')); } });
    $$('[tabindex]:not([tabindex="-1"]):not(a):not(button):not(input):not(select):not(textarea):not(li),[role=slider]', scope).forEach(e => { if(!hasName(e) && !e.textContent.trim()) e.setAttribute('aria-label', w('handlew')); }); }
  const toName = new Set(); let nameQueued = false;
  const queueName = d => { if(!d) return; toName.add(d); if(!nameQueued){ nameQueued = true; queueMicrotask(() => { nameQueued = false; toName.forEach(nameControls); toName.clear(); }); } };
  new MutationObserver(ms => ms.forEach(m => { if(m.addedNodes.length && m.target.closest) queueName(m.target.closest('.demo[data-ready]')); })).observe(content, {childList:true, subtree:true});
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if(n.nodeType===1 && (n.tagName==='svg'||n.querySelector?.('svg'))) fixSvg(n.tagName==='svg'?n.parentNode:n); else if(n.nodeType===1 && n.closest && n.closest('svg')) fixSvg(n.closest('svg').parentNode); }))).observe(content, {childList:true, subtree:true});

  function applyStatic(){
    document.documentElement.lang = LANG==='cn' ? 'zh-Hans' : LANG; document.documentElement.dataset.lang = LANG;
    document.title = S('title');
    $$('[data-i18n]').forEach(e => { e.innerHTML = S(e.dataset.i18n); });
    $$('[data-i18n-attr]').forEach(e => e.dataset.i18nAttr.split(';').forEach(p => { const [a,k] = p.split(':'); e.setAttribute(a, S(k)); }));
    $('#abbrs').innerHTML = ABBRS.map(([a,b]) => `<li><b>${a}</b><span class="ax">${typeof b==='function' ? b() : b}</span></li>`).join('');
    $('#rmnote').textContent = RM ? S('rmnote') : '';
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang===LANG)));
    fitPlaceholder();
  }
  // Narrow headers: short placeholder so it is not cut off ("Search" / "검색" / "搜索")
  const PH_NARROW = matchMedia('(max-width: 560px)');
  function fitPlaceholder(){ if(PH_NARROW.matches) q.placeholder = S('qphShort'); }

  // heading link markup shared by category (h2) and term (h3) headings: the heading text is the link; last word + chain icon kept together
  const LINK_ICO = '<svg class="anchor-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  const headingLink = (id, text) => { const m = text.match(/^(.*?)(\S+)$/s); return `<a class="anchor" href="#${id}">${m ? m[1] : ''}<span class="anchor-tail">${m ? m[2] : text}${LINK_ICO}</span></a>`; };
  function build(){
    content.textContent = ''; toc.textContent = ''; chips.textContent = '';
    CATS.forEach(c => {
      const terms = TERMS.filter(t => t.cat===c.id);
      const name = LANG==='ko' ? c.ko : LANG==='cn' ? c.zh : c.en;
      const sec = h(`<section class="cat" id="${c.id}" aria-labelledby="${c.id}-h"><header><h2 id="${c.id}-h">${headingLink(c.id, name)}</h2><p class="cat-desc">${c.desc}</p></header></section>`);
      terms.forEach(t => {
        const nm = LANG==='ko' ? t.ko : LANG==='cn' ? t.zh : t.en;
        const art = h(`<article class="term" id="t-${t.id}"><h3>${headingLink('t-'+t.id, nm)}</h3><p class="desc">${t.desc}</p><p class="ex"><b>${S('inui')}</b>${t.ex}</p><div class="demo" role="group" aria-label="${nm} ${S('demow')}"></div></article>`);
        art.dataset.search = BLOB[t.id];
        sec.appendChild(art);
      });
      content.appendChild(sec);
      toc.appendChild(h(`<li data-c="${c.id}"><a href="#${c.id}"><span>${name}</span><span class="n">${terms.length}</span></a></li>`));
      chips.appendChild(h(`<a href="#${c.id}" data-c="${c.id}">${name}</a>`));
    });
    io.disconnect(); spy.disconnect();
    $$('.demo', content).forEach(d => io.observe(d));
    $$('section.cat', content).forEach(s => spy.observe(s));
    chipsEnd();
  }
  // right-edge fade on the chip row until it is scrolled to the end
  const chipsEnd = () => chips.classList.toggle('at-end', chips.scrollLeft + chips.clientWidth >= chips.scrollWidth - 2);
  chips.addEventListener('scroll', chipsEnd, {passive:true}); addEventListener('resize', chipsEnd);

  // ---------- pin: keep a target at a fixed offset while demos above it mount and change height ----------
  let pin = null, looping = false;
  function align(){ if(!pin) return; const now = performance.now(); if(now > pin.until || !pin.el.isConnected){ pin = null; return; }
    const d = pin.el.getBoundingClientRect().top - (pin.off == null ? HDR + 16 : pin.off); if(Math.abs(d) >= 1){ scrollTo({top: scrollY + d, behavior:'instant'}); pin.until = Math.min(Math.max(pin.until, now + 600), pin.start + 6000); } }
  function loop(){ align(); if(pin) requestAnimationFrame(loop); else looping = false; }
  function settle(el, off){ pin = {el, off, start: performance.now(), until: performance.now() + 2500}; align(); if(!looping && pin){ looping = true; requestAnimationFrame(loop); } }
  ['wheel','touchstart','keydown','pointerdown'].forEach(ev => addEventListener(ev, () => { pin = null; }, {passive:true, capture:true}));
  function prime(el){ const arts = $$('.term', content); const first = el.classList.contains('term') ? el : $('.term', el); const i = arts.indexOf(first); if(i < 0) return;
    arts.slice(Math.max(0, i-3), i+6).forEach(a => { const d = $('.demo', a); if(d && !d.dataset.ready){ io.unobserve(d); initDemo(d); } }); }
  function goHash(){ let id = location.hash.slice(1); try{ id = decodeURIComponent(id); }catch(e){}
    const el = id && document.getElementById(id); if(!el || !content.contains(el) || el.classList.contains('hidden')) return false;
    prime(el); settle(el, null); return true; }  // null = follow the live header height
  addEventListener('hashchange', goHash);

  // heading link: update the hash without jumping, copy the full URL, show a brief localized toast (only if the copy succeeded)
  const live = h('<div class="copy-toast" role="status" aria-live="polite"></div>'); document.body.appendChild(live);
  let toastT = 0;
  const showToast = msg => { live.textContent = msg; live.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => { live.classList.remove('show'); }, 1800); };
  content.addEventListener('click', e => {
    const a = e.target.closest('a.anchor'); if(!a || !content.contains(a)) return;
    if(e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;  // let modified clicks open in a new tab etc.
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    const url = location.href.split('#')[0] + '#' + id;
    try{ history.replaceState(history.state, '', '#' + id); }catch(err){}
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(() => showToast(S('copied')), () => {});
    }
  });

  // highlight matches inside the visible hits (restored before every new query)
  const MARKED = new Map();
  function highlight(v){ MARKED.forEach((html, el) => { el.innerHTML = html; }); MARKED.clear(); if(!v) return;
    const re = new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    $$('.term:not(.hidden)', content).forEach(a => $$('h3 > span, .desc, .ex', a).forEach(el => { if(!el.textContent.toLowerCase().includes(v)) return; MARKED.set(el, el.innerHTML);
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
      nodes.forEach(n => { const s = n.nodeValue; if(!s.toLowerCase().includes(v)) return; const f = document.createDocumentFragment(); let i = 0, m; re.lastIndex = 0;
        while((m = re.exec(s))){ if(!m[0].length){ re.lastIndex++; continue; } if(m.index > i) f.append(s.slice(i, m.index)); const mk = document.createElement('mark'); mk.textContent = m[0]; f.append(mk); i = m.index + m[0].length; }
        f.append(s.slice(i)); n.replaceWith(f); }); })); }
  const SUGG = ['fsm','debounce','hysteresis'];
  const tName = t => LANG==='ko' ? t.ko : LANG==='cn' ? t.zh : t.en;
  function renderSugg(){ const box = $('#qsugg'); box.textContent = '';
    SUGG.map(id => TERMS.find(t => t.id===id)).filter(Boolean).forEach(t => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = tName(t); b.onclick = () => { q.value = tName(t); filter(); q.focus(); }; box.append(b); }); }
  $('#qclear').addEventListener('click', () => { q.value = ''; filter(); q.focus(); });
  let lastV = '', preY = 0;
  function filter(){ const v = q.value.trim().toLowerCase(); let shown=0; q.parentElement.classList.toggle('active', !!v);
    const was = lastV; lastV = v; if(v && !was) preY = scrollY;
    document.body.classList.toggle('searching', !!v); MARKED.forEach((html, el) => { el.innerHTML = html; }); MARKED.clear();
    $$('section.cat', content).forEach(sec => { let n=0; $$('.term', sec).forEach(a => { const ok = !v || a.dataset.search.includes(v); a.classList.toggle('hidden', !ok); if(ok){ n++; if(v) { const d=$('.demo',a); if(d && !d.firstChild){ io.unobserve(d); initDemo(d); } } } });
      sec.classList.toggle('hidden', n===0); shown+=n; const li=$(`#toc li[data-c="${sec.id}"]`); li.classList.toggle('hide', n===0); $('.n',li).textContent = v ? n : $$('.term',sec).length; });
    cnt.textContent = v ? `${shown} / ${total}` : nTerms(total); empty.classList.toggle('show', shown===0); if(shown===0) renderSugg();
    highlight(v);
    if(v !== was){ pin = null;
      if(v){ const f = $('section.cat:not(.hidden)', content); scrollTo({top: f ? f.getBoundingClientRect().top + scrollY - (HDR + 16) : 0, behavior:'instant'}); }  // first hit's category header at the top
      else scrollTo({top: preY, behavior:'instant'}); } }
  q.addEventListener('input', filter);

  function renderAll(){
    // remember which term is at the top so the reader keeps their place
    const first = topTerm();
    const keep = first ? {id:first.id, off:first.getBoundingClientRect().top} : null;
    applyStatic(); build(); measureHdr();
    if(ALL) $$('.demo', content).forEach(d => { io.unobserve(d); initDemo(d); });
    else if(keep){ // initialise demos around the anchor first so heights match before we restore the scroll
      const el = document.getElementById(keep.id); const arts = $$('.term', content); const i = arts.indexOf(el);
      arts.slice(Math.max(0,i-3), i+6).forEach(a => { const d=$('.demo',a); io.unobserve(d); initDemo(d); }); }
    filter();
    if(keep){ const el = document.getElementById(keep.id); if(el) settle(el, keep.off); }
  }
  function topTerm(){ return $$('.term', content).find(a => a.getBoundingClientRect().bottom > HDR + 16 && !a.classList.contains('hidden')); }
  window.__setLang = l => { l = LANGS.includes(l) ? l : 'en'; if(l===LANG) return; LANG = l; try{ localStorage.setItem(LANG_KEY, l); }catch(e){} renderAll(); };
  $$('#lang button').forEach(b => b.addEventListener('click', () => window.__setLang(b.dataset.lang)));

  PH_NARROW.addEventListener('change', renderAll);
  document.addEventListener('keydown', e => { if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable){ e.preventDefault(); q.focus(); } if(e.key==='Escape' && document.activeElement===q){ q.value=''; q.dispatchEvent(new Event('input')); } });

  // scroll restoration: remember the top term (not the pixel offset, which changes as demos mount)
  const SKEY = 'uiux-glossary-pos';
  if('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const savePos = () => { const a = topTerm(); try{ sessionStorage.setItem(SKEY, JSON.stringify(a && scrollY > 0 ? {id:a.id, off:Math.round(a.getBoundingClientRect().top)} : {})); }catch(e){} };
  addEventListener('pagehide', savePos); document.addEventListener('visibilitychange', () => { if(document.visibilityState==='hidden') savePos(); });

  // mobile: hide the chip row while scrolling down, bring it back on scroll up; back-to-top button
  const toTop = $('#totop'); let lastY = scrollY, ticking = false;
  addEventListener('scroll', () => { if(ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; const y = scrollY, dy = y - lastY; lastY = y;
    toTop.classList.toggle('show', y > innerHeight * 1.5);
    if(!chips.offsetParent) return;
    if(y < HDR){ hdr.classList.remove('chips-off'); return; }
    if(pin || Math.abs(dy) > innerHeight) return;  // ignore programmatic jumps
    if(dy > 4) hdr.classList.add('chips-off'); else if(dy < -4) hdr.classList.remove('chips-off'); }); }, {passive:true});
  chips.addEventListener('focusin', () => hdr.classList.remove('chips-off'));
  toTop.addEventListener('click', () => { pin = null; scrollTo({top:0, behavior: RM ? 'instant' : 'smooth'}); $('.brand').focus({preventScroll:true}); });

  renderAll();
  const navType = (performance.getEntriesByType('navigation')[0] || {}).type;
  let saved = null; try{ saved = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); }catch(e){}
  const back = saved && saved.id && (navType==='reload' || navType==='back_forward') && document.getElementById(saved.id);
  if(back){ prime(back); settle(back, saved.off); } else if(location.hash) goHash();
  document.documentElement.dataset.ready = '1';
})();
