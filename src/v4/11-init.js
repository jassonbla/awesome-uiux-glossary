// ---------- render (language-aware) ----------
(function init(){
  const content = $('#content'), toc = $('#toc'), chips = $('#chips');
  const q = $('#q'), cnt = $('#qcount');
  const total = TERMS.length;
  const ALL = location.search.includes('all');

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
    { const lb = $('#lmbtn'), lm = $('#lmmenu'); if(lb){ lb.textContent = LANG.toUpperCase(); lb.setAttribute('aria-label', S('lmb')); }
      if(lm) $$('.lm-item', lm).forEach(b => b.setAttribute('aria-checked', String(b.dataset.lang===LANG))); }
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


  function renderAll(){
    // remember which term is at the top so the reader keeps their place
    const first = topTerm();
    const keep = first ? {id:first.id, off:first.getBoundingClientRect().top} : null;
    applyStatic(); build(); measureHdr();
    if(ALL) $$('.demo', content).forEach(d => { io.unobserve(d); initDemo(d); });
    else if(keep){ // initialise demos around the anchor first so heights match before we restore the scroll
      const el = document.getElementById(keep.id); const arts = $$('.term', content); const i = arts.indexOf(el);
      arts.slice(Math.max(0,i-3), i+6).forEach(a => { const d=$('.demo',a); io.unobserve(d); initDemo(d); }); }
    dd.render(); if(sovOpen) ov.render();
    if(keep){ const el = document.getElementById(keep.id); if(el) settle(el, keep.off); }
  }
  function topTerm(){ return $$('.term', content).find(a => a.getBoundingClientRect().bottom > HDR + 16 && !a.classList.contains('hidden')); }
  window.__setLang = l => { l = LANGS.includes(l) ? l : 'en'; if(l===LANG) return; LANG = l; try{ localStorage.setItem(LANG_KEY, l); }catch(e){} renderAll(); };
  $$('#lang button').forEach(b => b.addEventListener('click', () => window.__setLang(b.dataset.lang)));

  PH_NARROW.addEventListener('change', renderAll);
  document.addEventListener('keydown', e => { if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable && !sovOpen && !e.ctrlKey && !e.metaKey && !e.altKey){ e.preventDefault(); if(MQ_ICON.matches) openSov(); else q.focus(); } });

  // ---------- search: one autocomplete model. Header input + dropdown on desktop, full-screen overlay on phones ----------
  // (the old in-place page filtering is gone: typing no longer hides sections or scrolls the page; picking a result jumps to the term)
  const tName = t => LANG==='ko' ? t.ko : LANG==='cn' ? t.zh : t.en;
  const catName = id => { const c = CATS.find(x => x.id===id); return c ? (LANG==='ko' ? c.ko : LANG==='cn' ? c.zh : c.en) : ''; };
  const DESC = {};  // lowercase-able plain description + example text per language, built on first use
  const descOf = t => { const k = LANG+t.id; return DESC[k] || (DESC[k] = (t.desc+' '+t.ex).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&middot;/g,'·').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()); };
  const MAX_HITS = 20;
  // ranking: 0 current-language name prefix, 1 other-language name / id prefix, 2 current-language substring, 3 other-language / id substring, 4 description or example text
  function searchTerms(raw){
    const v = raw.trim().toLowerCase(); if(!v) return [];
    const out = [];
    TERMS.forEach((t, i) => {
      const cur = tName(t), cl = cur.toLowerCase();
      const alts = [['en', t.en], ['ko', t.ko], ['cn', t.zh]].filter(([l, s]) => l !== LANG && s).map(([l, s]) => ({s, lo: s.toLowerCase()}));
      const idw = t.id.replace(/-/g, ' '); alts.push({s: idw, lo: idw, id: true});
      const ci = cl.indexOf(v); let tier = -1, pos = 0, alt = null;
      if(ci === 0) tier = 0;
      else if((alt = alts.find(a => a.lo.startsWith(v)))) tier = 1;
      else if(ci > 0){ tier = 2; pos = ci; }
      else if((alt = alts.find(a => a.lo.includes(v)))){ tier = 3; pos = alt.lo.indexOf(v); }
      else { const di = descOf(t).toLowerCase().indexOf(v); if(di >= 0){ tier = 4; pos = di; } }
      if(tier >= 0) out.push({t, tier, pos, alt, i, len: cur.length});
    });
    out.sort((a, b) => a.tier - b.tier || a.pos - b.pos || a.len - b.len || a.i - b.i);
    return out.slice(0, MAX_HITS);
  }
  const hl = (el, text, v) => { const i = v ? text.toLowerCase().indexOf(v) : -1; if(i < 0){ el.textContent = text; return el; }
    const m = document.createElement('mark'); m.textContent = text.slice(i, i + v.length); el.append(text.slice(0, i), m, text.slice(i + v.length)); return el; };
  const span = cls => { const s = document.createElement('span'); s.className = cls; return s; };

  // generic combobox/listbox: o = {input, list, status, show(hasQuery, count), pick(term)}
  function makeAC(o){
    let res = [], act = -1;
    const setActive = (i, scroll) => { act = i; [...o.list.children].forEach((li, k) => li.setAttribute('aria-selected', String(k === i)));
      if(i < 0){ o.input.removeAttribute('aria-activedescendant'); return; }
      o.input.setAttribute('aria-activedescendant', o.list.id + '-o' + i);
      const li = o.list.children[i]; if(scroll && li){ const top = li.offsetTop, bot = top + li.offsetHeight; if(top < o.list.scrollTop) o.list.scrollTop = top; else if(bot > o.list.scrollTop + o.list.clientHeight) o.list.scrollTop = bot - o.list.clientHeight; } };
    function render(){
      const raw = o.input.value, v = raw.trim().toLowerCase(); res = searchTerms(raw); o.list.textContent = '';
      res.forEach((r, i) => { const li = document.createElement('li'); li.id = o.list.id + '-o' + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false'); li.className = 'ac-o';
        li.append(hl(span('ac-n'), tName(r.t), v));
        const sub = span('ac-c'); sub.append(catName(r.t.cat));
        if(r.alt){ sub.append(' · '); const a = hl(span(r.alt.id ? 'ac-alt mono' : 'ac-alt'), r.alt.s, v); sub.append(a); }
        else if(r.tier === 4){ const d = descOf(r.t), s0 = Math.max(0, r.pos - 24); sub.append(' · '); sub.append(hl(span('ac-alt'), (s0 > 0 ? '…' : '') + d.slice(s0, r.pos + v.length + 64) + '…', v)); }
        li.append(sub); o.list.append(li); });
      o.input.setAttribute('aria-expanded', String(!!v && res.length > 0));
      setActive(res.length ? 0 : -1, false);
      o.show(!!v, res.length);
      if(o.status) o.status(v ? (res.length ? nRes(res.length) : S('empty')) : ''); }
    o.input.addEventListener('input', render);
    o.input.addEventListener('keydown', e => {
      if(e.isComposing || e.keyCode === 229) return;
      if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){ if(!res.length) return; e.preventDefault(); setActive(e.key === 'ArrowDown' ? (act + 1) % res.length : (act - 1 + res.length) % res.length, true); }
      else if(e.key === 'Enter' && act >= 0){ e.preventDefault(); o.pick(res[act].t); } });
    o.list.addEventListener('mousedown', e => e.preventDefault());  // keep focus (and the keyboard) in the input
    o.list.addEventListener('mousemove', e => { const li = e.target.closest('li'); if(li){ const i = [...o.list.children].indexOf(li); if(i !== act) setActive(i, false); } });
    o.list.addEventListener('click', e => { const li = e.target.closest('li'); if(li){ const i = [...o.list.children].indexOf(li); if(res[i]) o.pick(res[i].t); } });
    return {render, count: () => res.length};
  }

  // go to a term: same landing as a deep link (16px below the header), hash updated, heading focused + brief highlight
  function goTerm(t, replace){
    const el = document.getElementById('t-' + t.id); if(!el) return;
    try{ history[replace ? 'replaceState' : 'pushState'](null, '', '#t-' + t.id); }catch(err){}
    pin = null; prime(el); settle(el, null);
    const hd = $('h3', el); if(hd){ hd.setAttribute('tabindex', '-1'); hd.focus({preventScroll:true}); }
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1700);
  }

  // desktop: dropdown under the header input
  const qdrop = $('#qdrop'), qlist = $('#qlist'), qempty = $('#qempty');
  const dd = makeAC({input: q, list: qlist,
    show: (has, n) => { qdrop.hidden = !has || !q.matches(':focus'); qlist.hidden = n === 0; qempty.hidden = !(has && n === 0); cnt.textContent = has ? (n ? nRes(n) : '') : nTerms(total); },
    pick: t => { q.value = ''; dd.render(); q.blur(); goTerm(t); } });
  const closeDD = () => { qdrop.hidden = true; q.setAttribute('aria-expanded', 'false'); };
  q.addEventListener('focus', () => { if(q.value.trim()) dd.render(); });
  q.addEventListener('keydown', e => { if(e.key === 'Escape'){ e.preventDefault(); if(!qdrop.hidden) closeDD(); else if(q.value){ q.value = ''; dd.render(); } } });
  document.addEventListener('pointerdown', e => { if(!qdrop.hidden && !e.target.closest('.search-wrap')) closeDD(); });
  q.addEventListener('blur', () => setTimeout(() => { if(!q.matches(':focus')) closeDD(); }, 0));

  // phones / narrow touch: icon button -> full-screen overlay
  const MQ_ICON = matchMedia('(max-width:560px), (pointer:coarse) and (max-width:980px)');
  const sov = $('#sov'), sq = $('#sq'), qbtn = $('#qbtn'), sclose = $('#sclose'), shint = $('#shint'), slist = $('#sq-list'), sempty = $('#sempty'), sstat = $('#sstat');
  const INERT = ['#hdr', '.layout', 'footer.foot', '#totop'];
  let sovOpen = false, sovPushed = false, backPending = false;
  const ov = makeAC({input: sq, list: slist, status: m => { sstat.textContent = m; },
    show: (has, n) => { shint.hidden = has; slist.hidden = n === 0; sempty.hidden = !(has && n === 0); },
    pick: t => closeSov({pick: t}) });
  // The overlay and its input row are pinned to top:0 and never moved. visualViewport is used only to size the sheet to the visible height,
  // so the results list ends above the keyboard. Applied synchronously in the viewport event, no transition, no timers.
  const fitSov = () => { const vv = window.visualViewport; if(!vv || !sovOpen) return;
    sov.style.setProperty('--sov-h', Math.max(120, Math.round(vv.height * 100) / 100) + 'px'); };
  // body scroll lock: position:fixed on body (overflow:hidden alone is unreliable on iOS); scrollY saved and restored
  let lockY = 0;
  const lockBody = () => { lockY = scrollY; document.body.style.top = -lockY + 'px'; };
  const unlockBody = (restore) => { document.body.style.top = ''; if(restore) scrollTo({top: lockY, behavior:'instant'}); };
  function openSov(fromPop){
    if(sovOpen) return; sovOpen = true;
    lockBody(); sov.hidden = false; sov.setAttribute('aria-hidden', 'false'); root.classList.add('sov-open'); INERT.forEach(s => { const e = $(s); if(e) e.inert = true; });
    sq.value = ''; ov.render(); fitSov(); sq.focus({preventScroll:true});  // synchronous focus inside the tap gesture so iOS raises the keyboard; no scroll-into-view
    if(!fromPop){ try{ history.pushState({sov:1}, '', location.href); sovPushed = true; }catch(err){ sovPushed = false; } } else sovPushed = true;
  }
  function closeSov(opt){ opt = opt || {};
    if(!sovOpen) return; sovOpen = false;
    sq.blur(); sq.value = '';  // dismiss the keyboard while the overlay still covers the page
    // restore the page scroll while the overlay still covers it, then hide the overlay: one frame, no flash at a wrong scroll position
    root.classList.remove('sov-open'); unlockBody(!opt.pick);
    sov.hidden = true; sov.setAttribute('aria-hidden', 'true'); sov.style.removeProperty('--sov-h'); INERT.forEach(s => { const e = $(s); if(e) e.inert = false; });
    const wasPushed = sovPushed; sovPushed = false;
    if(opt.pick){ goTerm(opt.pick, wasPushed); return; }  // replace the overlay's history entry with the term's hash: no junk entry left behind
    if(wasPushed && !opt.fromPop){ backPending = true; history.back(); }
    qbtn.focus({preventScroll:true});
  }
  qbtn.addEventListener('click', () => openSov());
  sclose.addEventListener('click', () => closeSov());
  sov.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ e.preventDefault(); closeSov(); }
    else if(e.key === 'Tab'){ const f = [sq, sclose], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } });
  addEventListener('popstate', e => {
    if(backPending){ backPending = false; return; }
    if(sovOpen) closeSov({fromPop:true});
    else if(e.state && e.state.sov && MQ_ICON.matches) openSov(true); });
  MQ_ICON.addEventListener('change', () => { if(sovOpen) closeSov(); });
  if(window.visualViewport){ visualViewport.addEventListener('resize', fitSov); visualViewport.addEventListener('scroll', fitSov); }
  addEventListener('resize', fitSov);
  sq.addEventListener('focus', fitSov); sq.addEventListener('blur', fitSov);  // synchronous re-fit, no timers
  // touch on the backdrop / non-scrollable parts must not scroll the page behind
  sov.addEventListener('touchmove', e => { if(!e.target.closest('.ac-list') && e.cancelable) e.preventDefault(); }, {passive:false});


  // ---------- icon mode: single language button with a menu (menu button pattern) ----------
  const lmbtn = $('#lmbtn'), lmmenu = $('#lmmenu');
  let lmOpen = false;
  const lmItems = () => $$('.lm-item', lmmenu);
  function openLm(focusIdx){ if(lmOpen) return; lmOpen = true; lmmenu.hidden = false; lmbtn.setAttribute('aria-expanded', 'true');
    if(focusIdx != null){ const it = lmItems(); it[Math.max(0, Math.min(it.length-1, focusIdx))].focus(); } }
  function closeLm(refocus){ if(!lmOpen) return; lmOpen = false; lmmenu.hidden = true; lmbtn.setAttribute('aria-expanded', 'false'); if(refocus) lmbtn.focus({preventScroll:true}); }
  lmbtn.addEventListener('click', () => { if(lmOpen) closeLm(false); else openLm(null); });
  lmbtn.addEventListener('keydown', e => {
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); const it = lmItems(); const cur = it.findIndex(b => b.dataset.lang===LANG);
      openLm(e.key === 'ArrowDown' ? cur : (cur < 0 ? it.length-1 : cur)); } });
  lmmenu.addEventListener('keydown', e => { const it = lmItems(), i = it.indexOf(document.activeElement);
    if(e.key === 'ArrowDown'){ e.preventDefault(); it[(i+1) % it.length].focus(); }
    else if(e.key === 'ArrowUp'){ e.preventDefault(); it[(i-1+it.length) % it.length].focus(); }
    else if(e.key === 'Home'){ e.preventDefault(); it[0].focus(); }
    else if(e.key === 'End'){ e.preventDefault(); it[it.length-1].focus(); }
    else if(e.key === 'Escape'){ e.preventDefault(); closeLm(true); }
    else if((e.key === 'Enter' || e.key === ' ') && i >= 0){ e.preventDefault(); closeLm(true); window.__setLang(it[i].dataset.lang); }
    else if(e.key === 'Tab'){ closeLm(false); } });
  lmbtn.addEventListener('keydown', e => { if(e.key === 'Escape' && lmOpen){ e.preventDefault(); closeLm(true); } });
  lmmenu.addEventListener('click', e => { const b = e.target.closest('.lm-item'); if(!b) return; closeLm(true); window.__setLang(b.dataset.lang); });
  document.addEventListener('pointerdown', e => { if(lmOpen && !e.target.closest('#lm')) closeLm(false); }, true);
  addEventListener('scroll', () => { if(lmOpen) closeLm(false); }, {passive:true});

  // scroll restoration: remember the top term (not the pixel offset, which changes as demos mount)
  const SKEY = 'uiux-glossary-pos';
  if('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const savePos = () => { const a = topTerm(); try{ sessionStorage.setItem(SKEY, JSON.stringify(a && scrollY > 0 ? {id:a.id, off:Math.round(a.getBoundingClientRect().top)} : {})); }catch(e){} };
  addEventListener('pagehide', savePos); document.addEventListener('visibilitychange', () => { if(document.visibilityState==='hidden') savePos(); });

  // back-to-top button (the header with the chip row stays visible at all scroll positions)
  const toTop = $('#totop'); let ticking = false;
  addEventListener('scroll', () => { if(ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false;
    toTop.classList.toggle('show', scrollY > innerHeight * 1.5); }); }, {passive:true});
  toTop.addEventListener('click', () => { pin = null; scrollTo({top:0, behavior: RM ? 'instant' : 'smooth'}); $('.brand').focus({preventScroll:true}); });

  renderAll();
  const navType = (performance.getEntriesByType('navigation')[0] || {}).type;
  let saved = null; try{ saved = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); }catch(e){}
  const back = saved && saved.id && (navType==='reload' || navType==='back_forward') && document.getElementById(saved.id);
  if(back){ prime(back); settle(back, saved.off); } else if(location.hash) goHash();
  // paired panels (bad | good): give both label rows the same height, so the two stages start on one line even when one label wraps
  const eqTags = pair => {
    const tags = [...pair.querySelectorAll(':scope > .panel > .tag:first-child')]; if(tags.length < 2) return;
    tags.forEach(t => { t.style.minHeight = ''; });
    if(getComputedStyle(pair).gridTemplateColumns.split(' ').length < 2) return;
    const h = Math.max(...tags.map(t => t.getBoundingClientRect().height));
    tags.forEach(t => { t.style.minHeight = h + 'px'; });
  };
  const tagRO = new ResizeObserver(es => { const seen = new Set(); es.forEach(e => { const p = e.target.closest('.pair'); if(p && !seen.has(p)){ seen.add(p); eqTags(p); } }); });
  const watchPairs = () => $$('.pair', content).forEach(p => { if(p.__eq) return; p.__eq = 1; p.querySelectorAll(':scope > .panel > .tag:first-child').forEach(t => tagRO.observe(t)); eqTags(p); });
  new MutationObserver(() => requestAnimationFrame(watchPairs)).observe(content, {childList:true, subtree:true}); watchPairs();
  document.documentElement.dataset.ready = '1';
})();
