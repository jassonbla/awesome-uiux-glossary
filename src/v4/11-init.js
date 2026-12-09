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
  const spy = new IntersectionObserver(es => { es.forEach(e => { if(e.isIntersecting){ $$('#toc a, #chips a').forEach(a => a.classList.toggle('on', a.getAttribute('href')==='#'+e.target.id)); const chip=$(`#chips a[data-c="${e.target.id}"]`); if(chip && chips.offsetParent) chips.scrollTo({left: chip.offsetLeft-16, behavior: RM?'auto':'smooth'}); } }); }, {rootMargin:'-20% 0px -70% 0px'});

  function initDemo(el){ if(el.dataset.ready) return; el.dataset.ready = '1';
    const t = TERMS.find(x => 't-'+x.id === el.closest('.term').id); const f = DEMOS[t.demo];
    if(!f){ el.remove(); __logErr('missing demo '+t.demo); return; }
    try{ f(el, t); fixSvg(el); }catch(err){ __logErr('demo '+t.demo+': '+err.message+' '+(err.stack||'').split('\n')[1]); el.innerHTML = `<div class="demo-body small">${S('demoerr')}</div>`; } }
  function fixSvg(scope){ $$('svg [fill*="var("], svg [stroke*="var("]', scope).forEach(e => ['fill','stroke'].forEach(a => { const v=e.getAttribute(a); if(v && v.includes('var(')){ e.style.setProperty(a, v); e.removeAttribute(a); } })); }
  window.__fixSvg = fixSvg;
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if(n.nodeType===1 && (n.tagName==='svg'||n.querySelector?.('svg'))) fixSvg(n.tagName==='svg'?n.parentNode:n); else if(n.nodeType===1 && n.closest && n.closest('svg')) fixSvg(n.closest('svg').parentNode); }))).observe(content, {childList:true, subtree:true});

  function applyStatic(){
    document.documentElement.lang = LANG==='cn' ? 'zh-Hans' : LANG; document.documentElement.dataset.lang = LANG;
    document.title = S('title');
    $$('[data-i18n]').forEach(e => { e.innerHTML = S(e.dataset.i18n); });
    $$('[data-i18n-attr]').forEach(e => e.dataset.i18nAttr.split(';').forEach(p => { const [a,k] = p.split(':'); e.setAttribute(a, S(k)); }));
    $('#abbrs').innerHTML = ABBRS.map(([a,b]) => `<li><b>${a}</b>${typeof b==='function' ? b() : b}</li>`).join('');
    $('#rmnote').textContent = RM ? S('rmnote') : '';
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang===LANG)));
    fitPlaceholder();
  }
  // Narrow headers: short placeholder so it is not cut off ("Search" / "검색" / "搜索")
  const PH_NARROW = matchMedia('(max-width: 560px)');
  function fitPlaceholder(){ if(PH_NARROW.matches) q.placeholder = S('qphShort'); }

  function build(){
    content.textContent = ''; toc.textContent = ''; chips.textContent = '';
    CATS.forEach(c => {
      const terms = TERMS.filter(t => t.cat===c.id);
      const name = LANG==='ko' ? c.ko : LANG==='cn' ? c.zh : c.en;
      const sub = nTerms(terms.length);
      const sec = h(`<section class="cat" id="${c.id}" aria-labelledby="${c.id}-h"><header><h2 id="${c.id}-h">${name}<small>${sub}</small></h2><p class="cat-desc">${c.desc}</p></header></section>`);
      terms.forEach(t => {
        const badge = (t.poteto==='only' ? '<span class="badge">@poteto</span>' : t.poteto ? `<span class="badge">${S('alsop')}</span>` : '') + (t.ethan==='only' ? '<span class="badge">@ethan11O1</span>' : t.ethan ? `<span class="badge">${S('alsoe')}</span>` : '');
        const nm = LANG==='ko' ? t.ko : LANG==='cn' ? t.zh : t.en;
        const art = h(`<article class="term" id="t-${t.id}"><h3><span>${nm}</span>${badge}<a class="anchor" href="#t-${t.id}" aria-label="${nm} ${S('linkw')}">#</a></h3><p class="desc">${t.desc}</p><p class="ex"><b>${S('inui')}</b>${t.ex}</p><div class="demo" role="group" aria-label="${nm} ${S('demow')}"></div></article>`);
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
  }

  function filter(){ const v = q.value.trim().toLowerCase(); let shown=0; q.parentElement.classList.toggle('active', !!v);
    $$('section.cat', content).forEach(sec => { let n=0; $$('.term', sec).forEach(a => { const ok = !v || a.dataset.search.includes(v); a.classList.toggle('hidden', !ok); if(ok){ n++; if(v) { const d=$('.demo',a); if(d && !d.firstChild){ io.unobserve(d); initDemo(d); } } } });
      sec.classList.toggle('hidden', n===0); shown+=n; const li=$(`#toc li[data-c="${sec.id}"]`); li.classList.toggle('hide', n===0); $('.n',li).textContent = v ? n : $$('.term',sec).length; });
    cnt.textContent = v ? `${shown} / ${total}` : nTerms(total); empty.classList.toggle('show', shown===0); }
  q.addEventListener('input', filter);

  function renderAll(){
    // remember which term is at the top so the reader keeps their place
    const first = $$('.term', content).find(a => a.getBoundingClientRect().bottom > 90 && !a.classList.contains('hidden'));
    const keep = first ? {id:first.id, off:first.getBoundingClientRect().top} : null;
    applyStatic(); build();
    if(ALL) $$('.demo', content).forEach(d => { io.unobserve(d); initDemo(d); });
    else if(keep){ // initialise demos around the anchor first so heights match before we restore the scroll
      const el = document.getElementById(keep.id); const arts = $$('.term', content); const i = arts.indexOf(el);
      arts.slice(Math.max(0,i-3), i+6).forEach(a => { const d=$('.demo',a); io.unobserve(d); initDemo(d); }); }
    filter();
    if(keep){ const el = document.getElementById(keep.id); if(el){ const y = el.getBoundingClientRect().top + scrollY - keep.off; scrollTo({top:y, behavior:'instant'}); } }
  }
  window.__setLang = l => { l = LANGS.includes(l) ? l : 'en'; if(l===LANG) return; LANG = l; try{ localStorage.setItem(LANG_KEY, l); }catch(e){} renderAll(); };
  $$('#lang button').forEach(b => b.addEventListener('click', () => window.__setLang(b.dataset.lang)));

  PH_NARROW.addEventListener('change', renderAll);
  document.addEventListener('keydown', e => { if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable){ e.preventDefault(); q.focus(); } if(e.key==='Escape' && document.activeElement===q){ q.value=''; q.dispatchEvent(new Event('input')); } });

  renderAll();
  document.documentElement.dataset.ready = '1';
})();
