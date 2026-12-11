(function(){
  /* Icons: serve the Lucide icons from this project's icons/ folder instead of unpkg.com, which the hosted page cannot reach */
  if (window.__lcFix) return; window.__lcFix = true;
  const CDN = /^https?:\/\/unpkg\.com\/lucide-static@[^/]+\/icons\//;
  const BASE = new URL('icons/', (document.currentScript && document.currentScript.src) || document.baseURI).href;
  const fix = el => { const s = el.getAttribute && el.getAttribute('src'); if (s && CDN.test(s)) el.setAttribute('src', BASE + s.replace(CDN, '')); };
  const scan = root => { if (root.nodeType !== 1) return; if (root.tagName === 'IMG') fix(root); root.querySelectorAll && root.querySelectorAll('img[src*="lucide-static"]').forEach(fix); };
  new MutationObserver(ms => { for (const m of ms) { if (m.type === 'attributes') fix(m.target); else m.addedNodes.forEach(scan); } })
    .observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
  const all = () => scan(document.documentElement);
  all(); document.addEventListener('DOMContentLoaded', all);
})();
(function(){
  if (window.__dsFx) return; window.__dsFx = true;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const css = `
  button,[role=tab],a,input,select,textarea{transition:background-color .15s ease,color .15s ease,border-color .15s ease,box-shadow .18s ease,filter .12s ease,opacity .15s ease}
  button:not(:disabled):active{filter:brightness(.94)}
  :focus-visible{outline:2px solid color-mix(in oklab,var(--ring,#054431) 60%,transparent);outline-offset:2px}
  [data-fx-card]{transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .25s ease,border-color .25s ease;transform-style:preserve-3d;will-change:transform}
  [data-fx-card][data-fx-on]{background-image:radial-gradient(260px circle at var(--fx-x,50%) var(--fx-y,50%),color-mix(in oklab,#00B894 6%,transparent),transparent 72%)!important;transition:transform .12s linear,box-shadow .25s ease,border-color .25s ease}
  [data-fx-card][data-fx-on]:not([data-fx-tile]){box-shadow:0 8px 24px -14px rgba(17,24,39,.12),0 1px 2px rgba(17,24,39,.04)!important;border-color:color-mix(in oklab,#00B894 40%,var(--border,#E3E6EA))!important}
  div[style*="display:grid"][style*="border-bottom:1px solid var(--muted)"]:hover,div[style*="display: grid"][style*="border-bottom: 1px solid var(--muted)"]:hover{background-color:color-mix(in oklab,var(--muted,#F4F5F7) 70%,transparent)}
  @media (prefers-reduced-motion: no-preference){
    @keyframes fxPop{0%{transform:scale(.4)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
    @keyframes fxFade{from{opacity:0}to{opacity:1}}
    @keyframes fxRight{from{transform:translateX(24px);opacity:0}to{transform:none;opacity:1}}
    @keyframes fxUp{from{transform:translateY(12px) scale(.98);opacity:0}to{transform:none;opacity:1}}
    @keyframes fxDrop{from{transform:translateY(-4px);opacity:0}to{transform:none;opacity:1}}
    [role=radio][aria-checked=true] > span > span{animation:fxPop .28s cubic-bezier(.3,1.4,.5,1)}
    div[style*="position:fixed"][style*="inset:0"][style*="rgba(0,0,0"],div[style*="position: fixed"][style*="inset: 0"][style*="rgba(0, 0, 0"],.ui-overlay{animation:fxFade .2s ease}
    aside[style*="position:fixed"][style*="right:0"],aside[style*="position: fixed"][style*="right: 0"]{animation:fxRight .28s cubic-bezier(.2,.7,.2,1)}
    [role=dialog]{animation:fxUp .24s cubic-bezier(.2,.7,.2,1)}
    .ui-popover,.ui-menu,[role=menu],[role=listbox]{animation:fxDrop .16s ease}
    [aria-expanded] + * [role=radiogroup],nav [aria-expanded=true] ~ *{animation:fxDrop .18s ease}
  }`;
  const st = document.createElement('style'); st.id = 'ds-fx'; st.textContent = css; document.head.appendChild(st);

  const isCard = el => {
    if (!(el instanceof HTMLElement) || el.hasAttribute('data-fx-no')) return false;
    if (el.hasAttribute('data-fx-card')) return true;
    const cs = getComputedStyle(el);
    const cardish = el.classList.contains('ui-card') || (cs.borderTopWidth === '1px' && cs.borderTopStyle === 'solid' && parseFloat(cs.borderTopLeftRadius) >= 10 && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.position !== 'fixed');
    if (!cardish) { const p = el.parentElement; if (!p) return false; const pc = getComputedStyle(p); if (!(pc.display === 'grid' && p.children.length >= 3 && pc.borderTopWidth === '1px' && parseFloat(pc.borderTopLeftRadius) >= 10)) return false; const r0 = el.getBoundingClientRect(); if (r0.height < 60 || r0.height > 220 || el.querySelector('input,select,textarea,table')) return false; el.setAttribute('data-fx-tile', ''); return true; }
    if (el.closest('[role=dialog],aside,header,.ui-popover')) return false;
    if (el.querySelector('input,select,textarea,table,[role=radiogroup],[role=tablist]')) return false;
    const r = el.getBoundingClientRect();
    return r.height > 40 && r.height < 360 && r.width < 980 && !el.querySelector('[data-fx-card]');
  };
  const cache = new WeakMap();
  const findCard = t => { let el = t; for (let i = 0; el && i < 8; i++, el = el.parentElement) { if (!cache.has(el)) cache.set(el, isCard(el)); if (cache.get(el)) return el; } return null; };
  let cur = null, raf = 0, ev = null;
  const reset = el => { el.removeAttribute('data-fx-on'); el.style.transform = ''; };
  {
    document.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return; ev = e; const now = Date.now(); if (now - raf < 16) return; raf = now;
      (() => {
        const c = findCard(ev.target);
        if (cur && cur !== c) reset(cur);
        cur = c; if (!c) return;
        c.setAttribute('data-fx-card', ''); c.setAttribute('data-fx-on', '');
        const r = c.getBoundingClientRect(); const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        c.style.setProperty('--fx-x', (x * 100).toFixed(1) + '%'); c.style.setProperty('--fx-y', (y * 100).toFixed(1) + '%');
        if (!RM && !c.hasAttribute('data-fx-tile')) { const k = Math.max(1, Math.min(2.5, 420 / r.width * 2.5)); c.style.transform = `perspective(900px) rotateX(${((.5 - y) * k).toFixed(2)}deg) rotateY(${((x - .5) * k).toFixed(2)}deg) translateY(-1px)`; }
      })();
    }, { passive: true });
    document.addEventListener('pointerleave', () => { if (cur) reset(cur); cur = null; });
    addEventListener('scroll', () => { if (cur) { reset(cur); cur = null; } }, { passive: true, capture: true });
  }

  if (!RM) {
    const done = new WeakSet(); const NUM = /^(\d{1,3}(?:,\d{3})*|\d+)(%?)$/;
    const count = () => {
      document.querySelectorAll('main *').forEach(el => {
        if (done.has(el) || el.children.length) return;
        const t = (el.textContent || '').trim(); const m = t.match(NUM); if (!m) return;
        const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 20) { done.add(el); return; }
        done.add(el); const end = parseInt(m[1].replace(/,/g, ''), 10); if (!end || end < 3) return;
        const node = el.firstChild; if (!node || node.nodeType !== 3) return;
        const fmt = n => (m[1].includes(',') ? n.toLocaleString('en-US') : String(n)) + m[2];
        const t0 = Date.now(), D = 700;
        const tick = () => { if (!node.isConnected) return; if (node.nodeValue.trim() !== el.__fxLast && el.__fxLast !== undefined) return; const p = Math.min(1, (Date.now() - t0) / D); const v = p < 1 ? fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))) : t; node.nodeValue = v; el.__fxLast = v; if (p < 1) setTimeout(tick, 16); };
        tick(); setTimeout(() => { if (node.isConnected && node.nodeValue === el.__fxLast) node.nodeValue = t; }, D + 80);
      });
    };
    let to = 0; const mo = new MutationObserver(() => { clearTimeout(to); to = setTimeout(count, 120); });
    const start = () => { count(); mo.observe(document.body, { childList: true, subtree: true }); };
    document.readyState === 'complete' ? setTimeout(start, 300) : addEventListener('load', () => setTimeout(start, 300));
  }
})();
