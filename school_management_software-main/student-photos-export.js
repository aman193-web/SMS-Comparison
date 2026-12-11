(function(){
  if (window.DSPhotos) return;
  const KEY = 'ds-student-photos';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const k = n => String(n || '').trim().toLowerCase();
  const emit = () => window.dispatchEvent(new Event('ds-photos'));
  window.addEventListener('storage', e => { if (e.key === KEY) emit(); });

  function cropper(src, done) {
    const OUT = 320, V = 280;
    const ov = document.createElement('div');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Crop photo');
    ov.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:grid;place-items:center;padding:16px;font-family:inherit';
    ov.innerHTML = `
      <div style="width:min(400px,100%);background:var(--card,#fff);border:1px solid var(--border,#E3E6EA);border-radius:14px;box-shadow:0 24px 60px rgba(17,24,39,.25);padding:20px;display:flex;flex-direction:column;gap:14px;color:var(--foreground,#111827)">
        <div style="display:flex;flex-direction:column;gap:2px"><b style="font-size:16px;font-weight:600">Crop photo</b><span style="font-size:13px;color:var(--muted-foreground,#6B7280)">Drag to position. Use the slider to zoom.</span></div>
        <div data-v style="position:relative;width:${V}px;max-width:100%;aspect-ratio:1;align-self:center;border-radius:12px;overflow:hidden;background:#111827;cursor:grab;touch-action:none;user-select:none">
          <img data-i alt="" draggable="false" style="position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;pointer-events:none">
          <div style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle closest-side at center,transparent calc(100% - 1px),rgba(0,0,0,.55) 100%)"></div>
          <div style="position:absolute;inset:0;pointer-events:none;border-radius:999px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.85)"></div>
        </div>
        <div style="display:flex;gap:10px;align-items:center"><span style="font-size:12px;color:var(--muted-foreground,#6B7280)">Zoom</span><input data-z type="range" min="1" max="4" step="0.01" value="1" style="flex:1;accent-color:var(--primary,#054431)" aria-label="Zoom"><button data-r type="button" title="Rotate 90°" aria-label="Rotate" style="width:36px;height:36px;border-radius:8px;border:1px solid var(--border,#E3E6EA);background:var(--card,#fff);cursor:pointer;display:grid;place-items:center"><img src=((window.__resources||{}).lc_rotate_cw||"https://unpkg.com/lucide-static@0.460.0/icons/rotate-cw.svg") alt="" style="width:16px;height:16px;opacity:.75"></button></div>
        <div style="display:flex;gap:8px;justify-content:flex-end"><button data-c type="button" style="height:40px;padding:0 16px;border-radius:8px;border:1px solid var(--border,#E3E6EA);background:var(--card,#fff);font-size:14px;font-weight:500;cursor:pointer">Cancel</button><button data-ok type="button" style="height:40px;padding:0 16px;border-radius:8px;border:0;background:var(--primary,#054431);color:var(--primary-foreground,#fff);font-size:14px;font-weight:500;cursor:pointer">Use photo</button></div>
      </div>`;
    document.body.appendChild(ov);
    const vw = ov.querySelector('[data-v]'), im = ov.querySelector('[data-i]'), z = ov.querySelector('[data-z]');
    let img = new Image(), rot = 0, scale = 1, base = 1, x = 0, y = 0, W = 0, H = 0;
    const size = () => vw.getBoundingClientRect().width || V;
    const dims = () => rot % 180 ? [img.height, img.width] : [img.width, img.height];
    const clamp = () => { const S = size(), [w, h] = dims(), s = base * scale; x = Math.min(0, Math.max(S - w * s, x)); y = Math.min(0, Math.max(S - h * s, y)); };
    const draw = () => { clamp(); const s = base * scale, [w, h] = dims(); let t = `translate(${x}px,${y}px) scale(${s})`; if (rot === 90) t += ` translate(${h}px,0) rotate(90deg)`; else if (rot === 180) t += ` translate(${w}px,${h}px) rotate(180deg)`; else if (rot === 270) t += ` translate(0,${w}px) rotate(270deg)`; im.style.transform = t; };
    const fit = () => { const S = size(), [w, h] = dims(); base = S / Math.min(w, h); scale = 1; z.value = 1; x = (S - w * base) / 2; y = (S - h * base) / 2; draw(); };
    img.onload = () => { im.src = src; im.style.width = img.width + 'px'; im.style.height = img.height + 'px'; fit(); };
    img.src = src;
    let drag = null;
    vw.addEventListener('pointerdown', e => { drag = { px: e.clientX, py: e.clientY, x, y }; vw.setPointerCapture(e.pointerId); vw.style.cursor = 'grabbing'; });
    vw.addEventListener('pointermove', e => { if (!drag) return; x = drag.x + e.clientX - drag.px; y = drag.y + e.clientY - drag.py; draw(); });
    vw.addEventListener('pointerup', () => { drag = null; vw.style.cursor = 'grab'; });
    vw.addEventListener('wheel', e => { e.preventDefault(); z.value = Math.min(4, Math.max(1, +z.value - e.deltaY * 0.002)); z.dispatchEvent(new Event('input')); }, { passive: false });
    z.addEventListener('input', () => { const S = size(), c = S / 2, ns = +z.value, r = ns / scale; x = c - (c - x) * r; y = c - (c - y) * r; scale = ns; draw(); });
    ov.querySelector('[data-r]').onclick = () => { rot = (rot + 90) % 360; fit(); };
    const close = () => { ov.remove(); document.removeEventListener('keydown', esc); };
    const esc = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', esc);
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    ov.querySelector('[data-c]').onclick = close;
    ov.querySelector('[data-ok]').onclick = () => {
      const S = size(), s = base * scale, c = document.createElement('canvas'); c.width = c.height = OUT; const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, OUT, OUT); const f = OUT / S; g.setTransform(f * s, 0, 0, f * s, f * x, f * y);
      const [w, h] = dims(); if (rot === 90) { g.translate(h, 0); g.rotate(Math.PI / 2); } else if (rot === 180) { g.translate(w, h); g.rotate(Math.PI); } else if (rot === 270) { g.translate(0, w); g.rotate(-Math.PI / 2); }
      g.drawImage(img, 0, 0); done(c.toDataURL('image/jpeg', 0.88)); close();
    };
  }

  window.DSPhotos = {
    get: name => load()[k(name)] || '',
    set: (name, url) => { const m = load(); if (url) m[k(name)] = url; else delete m[k(name)]; try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} emit(); },
    pick: done => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/png,image/jpeg,image/webp'; inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; if (f.size > 8 * 1024 * 1024) { alert('Please choose an image under 8 MB.'); return; } const r = new FileReader(); r.onload = () => cropper(r.result, done); r.readAsDataURL(f); }; inp.click(); },
    crop: cropper
  };
  emit();
})();
