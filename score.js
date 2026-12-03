(() => {
  const KEYS = {
    design:  { label: 'Design',  color: '#CAFFA6', line: '#8FC47F', sub: 'architecture · UI/UX · real estate · fabrication' },
    science: { label: 'Science', color: '#A9E0F1', line: '#78B4C8', sub: 'building science · geometry · finance · energy' },
    ai:      { label: 'AI',      color: '#CC3333', line: '#CC3333', sub: 'machine learning · power grid · data centers' },
  };
  const ORDER = ['design', 'science', 'ai'];
  // anchors: a gentle wave across the page (desktop) or down it (mobile) — never a triangle
  const ANCHOR = {
    wide: { design: [0.22, 0.58], science: [0.6, 0.66], ai: [0.87, 0.42] },
    tall: { design: [0.34, 0.15], science: [0.64, 0.68], ai: [0.4, 0.94] },
  };
  const S = 'images/score/';
  const WORKS = [
    { t: 'AerroTerra', s: 'TPMS ceramic façade farming system · Harvard Innovation Labs', k: ['design', 'science'], h: 'projects/aerroterra.html', slug: 'aerroterra', big: 1 },
    { t: 'Wires or Storage?', s: 'Transmission congestion vs. battery storage · Harvard ES 215', k: ['science', 'ai'], h: 'projects/wires-or-storage.html', slug: 'wires-or-storage', big: 1 },
    { t: 'Latent Kiln', s: 'Vision models that read ceramics by dynasty and region', k: ['design', 'science', 'ai'], h: 'projects/latent-kiln.html', slug: 'latent-kiln', big: 1 },
    { t: 'Geometry as Function', s: 'TPMS lattices that move liquid in microgravity · MIT 16.88J', k: ['design', 'science'], h: 'projects/geometry-as-function.html', slug: 'geometry-as-function', big: 1 },
    { t: 'Robotic Low Relief', s: 'Parametric surface to robotic carving · GSD', k: ['design', 'science'], h: 'projects/digital-ceramics.html', slug: 'robotic-low-relief' },
    { t: 'In-Situ Addis Ababa', s: 'Modular waste upcycling · Asian Design Award Gold', k: ['design'], h: 'projects/addis-ababa.html', slug: 'addis-ababa' },
    { t: 'Newhouse III', s: 'HVAC, life-cycle assessment and Galapagos optimisation', k: ['science'], h: 'projects/newhouse.html', slug: 'newhouse' },
    { t: 'Nature Sanctum', s: 'A rainwater apparatus that cleanses the air · London', k: ['design', 'science'], h: 'projects/nature-sanctum.html', slug: 'nature-sanctum' },
    { t: 'The "Lotus"', s: 'Kinetic architecture · RoboticPlus.AI', k: ['design', 'science'], h: 'projects/lotus-roboticplus.html', slug: 'lotus' },
    { t: 'Self-Build Houses', s: 'Robotic-arm self-build housing research · Kunshan', k: ['design', 'science'], h: 'projects/self-build-kunshan.html', slug: 'self-build-kunshan' },
    { t: 'On-Soil', s: 'Luffa as a building material that cleans soil', k: ['design', 'science'], h: 'projects/on-soil.html', slug: 'on-soil' },
    { t: 'Eckel Art Enclave', s: 'Modular prefab bands for an artist residency', k: ['design'], h: 'projects/eckel-art-enclave.html', slug: 'eckel-art-enclave' },
    { t: 'Il Symbiotico Museo', s: 'Nature reclaims Fascist architecture · Marsala, Sicily', k: ['design'], h: 'projects/il-symbiotico-museo.html', slug: 'il-symbiotico-museo' },
    { t: 'Hope for Life', s: 'Primary school construction · Kigali, Rwanda', k: ['design'], h: 'projects/hope-for-life-kigali.html', slug: 'hope-for-life-kigali' },
    { t: 'Kairalooro School', s: 'Primary school competition · Senegal', k: ['design'], h: 'projects/kairalooro-school.html', slug: 'kairalooro-school' },
    { t: "Rwanda's Odyssey", s: 'A 30-foot scroll of 130 years · exhibited in Syracuse and Tokyo', k: ['design'], h: 'projects/rwanda-odyssey.html', slug: 'rwanda-odyssey' },
    { t: 'COLO Coffee', s: 'Pop-up and brand design workshop · Syracuse', k: ['design'], h: 'projects/colo-coffee.html', slug: 'colo-coffee' },
    { t: 'Supergraphic', s: 'Light installation on the Erie Canal', k: ['design'], h: 'projects/supergraphic-erie-canal.html', slug: 'supergraphic-erie-canal' },
    { t: 'Have a Good Sleep', s: 'Virtual reality video artwork · Arezzo', k: ['design'], h: 'projects/have-a-good-sleep.html', slug: 'have-a-good-sleep' },
  ];
  const WORDS = {
    design: ['Rhino', 'Grasshopper', 'UI/UX', 'ceramics', 'real estate development'],
    science: ['building science', 'life-cycle assessment', 'TPMS geometry', 'finance', 'Python'],
    ai: ['PyTorch', 'computer vision', 'power grid', 'data centers', 'battery storage'],
  };

  const root = document.querySelector('.score');
  if (!root) return;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const layer = root.querySelector('.score-cards');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let seed = 11;
  const rand = () => { seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dots = keys => keys.map(k => `<i style="background:${KEYS[k].color}"></i>`).join('');

  // ── DOM ────────────────────────────────────────────
  WORKS.forEach((w, i) => {
    const a = document.createElement('a');
    a.className = 'score-card';
    a.href = w.h;
    a.draggable = false;
    a.dataset.tags = w.k.map(k => KEYS[k].color).join(',');
    a.innerHTML = `<div class="sc-img"><img class="sc-cover" src="${S}${w.slug}-cover.webp" alt="${w.t}" loading="lazy" draggable="false">` +
      (w.slug === 'geometry-as-function' ? '' : `<img class="sc-thumb" src="${S}${w.slug}-thumb.webp" alt="" loading="lazy" draggable="false">`) +
      `</div><div class="sc-cap"><span class="sc-title"><span class="sc-dots">${dots(w.k)}</span>${w.t}</span><span class="sc-sub">${w.s}</span></div>`;
    layer.appendChild(a);
    Object.assign(w, { el: a, i, phase: rand() * 6.28, speed: 0.25 + rand() * 0.25, depth: 0.35 + rand() * 0.65, ox: 0, oy: 0 });
  });

  const kws = {};
  ORDER.forEach(k => {
    const b = document.createElement('button');
    b.className = 'clef';
    b.type = 'button';
    b.style.setProperty('--key', KEYS[k].color);
    b.dataset.tags = KEYS[k].color;
    b.innerHTML = `<span class="clef-word">${KEYS[k].label}</span><span class="clef-sub">${KEYS[k].sub}</span>`;
    root.appendChild(b);
    kws[k] = { el: b, x: 0, y: 0, phase: rand() * 6.28 };
  });

  const words = [];
  ORDER.forEach(k => WORDS[k].forEach(word => {
    const s = document.createElement('span');
    s.className = 'float-word';
    s.textContent = word;
    s.dataset.key = k;
    layer.before(s);
    words.push({ el: s, key: k, phase: rand() * 6.28, r: 0, a: 0, spin: (rand() < 0.5 ? -1 : 1) * (0.015 + rand() * 0.02) });
  }));

  // ── State ──────────────────────────────────────────
  let W, H, dpr, tall, CW, t = 0, last = performance.now(), running = true;
  let hoverKey = null, lockKey = null, hoverCard = null, mx = 0.5, my = 0.5, pmx = 0.5, pmy = 0.5;
  let drag = null;

  const activeKeys = () => hoverCard ? hoverCard.k : (hoverKey || lockKey) ? [hoverKey || lockKey] : null;

  // ── Layout: each work spirals out from its keywords to the nearest free spot ──
  function layout(extra = 0, shrink = 1) {
    tall = innerWidth < 700;
    root.style.height = tall ? Math.max(1250, innerHeight * 1.7) + extra + 'px' : '';
    const r = root.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    CW = (tall ? 104 : clamp(W * 0.09, 96, 148)) * shrink;

    const A = tall ? ANCHOR.tall : ANCHOR.wide;
    ORDER.forEach(k => {
      kws[k].x = A[k][0] * W; kws[k].y = A[k][1] * H;
      const b = kws[k].el.getBoundingClientRect();
      kws[k].w = b.width; kws[k].h = b.height;
    });

    seed = 11;
    const pad = tall ? 14 : clamp(W * 0.02, 16, 32), top = tall ? 16 : 24, bottom = tall ? 24 : 56;
    const rr = root.getBoundingClientRect(), tg = root.querySelector('.score-tag').getBoundingClientRect();
    const placed = [{ x: tg.left - rr.left - 8, y: tg.top - rr.top - 8, w: tg.width + 16, h: tg.height + 16 }];
    placed.push(...ORDER.map(k => ({ x: kws[k].x - kws[k].w / 2 - 14, y: kws[k].y - kws[k].h / 2 - 12, w: kws[k].w + 28, h: kws[k].h + 24 })));
    const free = (x, y, w, h) => x >= pad && y >= top && x + w <= W - pad && y + h <= H - bottom &&
      placed.every(o => x + w + pad <= o.x || o.x + o.w + pad <= x || y + h + pad <= o.y || o.y + o.h + pad <= y);
    let failed = false;
    const baseY = w => w.k.reduce((s, k) => s + kws[k].y, 0) / w.k.length;
    const order = [...WORKS].sort(tall ? (a, b) => baseY(a) - baseY(b) : (a, b) => (b.k.length - a.k.length) || ((b.big || 0) - (a.big || 0)));
    for (const w of order) {
      w.w = CW * (tall ? 1 : w.big ? 1.15 : w.k.length === 1 ? 0.86 : 0.96);
      w.h = w.w * 2 / 3 + 30;
      const bx = w.k.reduce((s, k) => s + kws[k].x, 0) / w.k.length + (rand() - 0.5) * 40;
      const by = w.k.reduce((s, k) => s + kws[k].y, 0) / w.k.length + (rand() - 0.5) * 40;
      const a0 = rand() * Math.PI * 2, sx = tall ? 1.4 : 0.85, sy = tall ? 0.7 : 1.35;
      let spot = null;
      const reach = tall ? H * (w.k.length === 1 ? 0.16 : 0.12) : W * (w.k.length === 1 ? 0.21 : 0.13);
      for (let r = 0; r < Math.max(W, H) && !spot; r += 6) {
        const n = Math.max(10, Math.round((2 * Math.PI * r) / 14));
        for (let j = 0; j < n && !spot; j++) {
          const ang = a0 + (j / n) * Math.PI * 2;
          const x = bx + Math.cos(ang) * r * sx - w.w / 2, y = by + Math.sin(ang) * r * sy - w.h / 2;
          if (Math.abs(tall ? y + w.h / 2 - by : x + w.w / 2 - bx) > reach) continue;
          if (free(x, y, w.w, w.h)) spot = [x, y];
        }
      }
      if (!spot) failed = true;
      [w.x, w.y] = spot || [clamp(bx - w.w / 2, pad, W - w.w - pad), clamp(by - w.h / 2, top, H - w.h - bottom)];
      placed.push({ x: w.x, y: w.y, w: w.w, h: w.h });
    }
    if (failed && (tall ? extra < 2400 : shrink > 0.55)) return layout(tall ? extra + 200 : 0, tall ? 1 : shrink * 0.92);
    WORKS.forEach(w => { w.hx = w.x; w.hy = w.y; w.el.style.width = w.w + 'px'; });

    words.forEach((d, i) => {
      const k = kws[d.key];
      d.r = k.w / 2 + 30 + (i % 3) * (tall ? 22 : 30) + rand() * 18;
      d.a = rand() * Math.PI * 2;
    });
  }

  // ── Frame ──────────────────────────────────────────
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce) t += dt;
    pmx += (mx - pmx) * Math.min(1, dt * 3);
    pmy += (my - pmy) * Math.min(1, dt * 3);
    const act = activeKeys();

    ORDER.forEach(k => {
      const kw = kws[k];
      kw.dx = Math.sin(t * 0.3 + kw.phase) * 6;
      kw.dy = Math.cos(t * 0.25 + kw.phase) * 5;
      kw.el.style.transform = `translate(${(kw.x + kw.dx).toFixed(1)}px, ${(kw.y + kw.dy).toFixed(1)}px) translate(-50%, -50%)`;
      kw.el.classList.toggle('dim', !!act && !act.includes(k));
    });

    for (const d of words) {
      const kw = kws[d.key];
      d.a += d.spin * dt * (reduce ? 0 : 1);
      const x = kw.x + Math.cos(d.a) * d.r * (tall ? 1.1 : 1.6);
      const y = kw.y + Math.sin(d.a) * d.r * 0.75 + Math.sin(t * 0.8 + d.phase) * 4;
      d.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      const kAct = hoverKey || lockKey;
      d.el.classList.toggle('on', kAct === d.key);
      d.el.classList.toggle('dim', !!act && !(kAct ? kAct === d.key : act.includes(d.key)));
    }

    for (const w of WORKS) {
      const fx = Math.sin(t * w.speed + w.phase) * 7 + (pmx - 0.5) * 22 * w.depth;
      const fy = Math.cos(t * w.speed * 0.8 + w.phase) * 6 + (pmy - 0.5) * 14 * w.depth;
      if (drag && drag.w === w && drag.moved) { w.ox = drag.dx; w.oy = drag.dy; }
      else { w.ox *= 1 - Math.min(1, dt * 5); w.oy *= 1 - Math.min(1, dt * 5); }
      w.cx = w.hx + fx + w.ox; w.cy = w.hy + fy + w.oy;
      w.el.style.transform = `translate3d(${w.cx.toFixed(1)}px, ${w.cy.toFixed(1)}px, 0)`;
      w.el.classList.toggle('dim', !!act && !w.k.some(k => act.includes(k)));
    }

    drawLinks(act);
    if (running) requestAnimationFrame(frame);
  }

  function drawLinks(act) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!act) return;
    const list = hoverCard ? [hoverCard] : WORKS.filter(w => w.k.some(k => act.includes(k)));
    ctx.lineWidth = 1;
    for (const w of list) {
      const x1 = w.cx + w.w / 2, y1 = w.cy + (w.w * 2 / 3) / 2;
      for (const k of w.k) {
        if (!act.includes(k) && !hoverCard) continue;
        const kw = kws[k], x2 = kw.x + kw.dx, y2 = kw.y + kw.dy;
        const mxp = (x1 + x2) / 2, myp = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.12;
        ctx.strokeStyle = KEYS[k].line;
        ctx.globalAlpha = hoverCard ? 0.95 : 0.55;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(mxp, myp, x2, y2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = KEYS[k].line;
        ctx.beginPath(); ctx.arc(x1, y1, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // ── Interaction ────────────────────────────────────
  function setHoverCard(w) {
    hoverCard = w;
    WORKS.forEach(x => x.el.classList.toggle('on', x === w));
  }
  root.addEventListener('pointermove', e => {
    const r = root.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height;
  });
  root.addEventListener('pointerleave', () => { mx = 0.5; my = 0.5; });

  WORKS.forEach(w => {
    w.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setHoverCard(w); });
    w.el.addEventListener('pointerleave', () => { if (hoverCard === w && !(drag && drag.w === w)) setHoverCard(null); });
    w.el.addEventListener('focus', () => setHoverCard(w));
    w.el.addEventListener('blur', () => setHoverCard(null));
    w.el.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.pointerType !== 'mouse') return;
      drag = { w, sx: e.clientX, sy: e.clientY, dx: w.ox, dy: w.oy, moved: false };
    });
    w.el.addEventListener('click', e => { if (w.dragged) { e.preventDefault(); w.dragged = false; } });
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; drag.w.el.classList.add('dragging'); }
    if (drag.moved) { drag.dx = dx; drag.dy = dy; }
  });
  addEventListener('pointerup', () => {
    if (!drag) return;
    if (drag.moved) { drag.w.dragged = true; drag.w.el.classList.remove('dragging'); }
    drag = null;
  });

  function setLock(k) {
    lockKey = lockKey === k ? null : k;
    ORDER.forEach(x => kws[x].el.classList.toggle('on', x === lockKey));
    document.querySelectorAll('.wi-filters button').forEach(b => b.classList.toggle('on', b.dataset.key === (lockKey || 'all')));
    document.querySelectorAll('.wi-list li').forEach(li => { li.hidden = !!lockKey && !li.dataset.keys.split(' ').includes(lockKey); });
  }
  ORDER.forEach(k => {
    kws[k].el.addEventListener('pointerenter', () => (hoverKey = k));
    kws[k].el.addEventListener('pointerleave', () => (hoverKey = null));
    kws[k].el.addEventListener('click', () => setLock(k));
  });

  // ── Index list ─────────────────────────────────────
  const list = document.querySelector('.wi-list');
  if (list) {
    WORKS.forEach((w, i) => {
      const li = document.createElement('li');
      li.dataset.keys = w.k.join(' ');
      li.dataset.tags = w.k.map(k => KEYS[k].color).join(',');
      li.innerHTML = `<a href="${w.h}"><span class="wi-num">${String(i + 1).padStart(2, '0')}</span>` +
        `<span class="wi-title">${w.t}</span><span class="wi-sub">${w.s}</span><span class="wi-dots">${dots(w.k)}</span></a>`;
      list.appendChild(li);
    });
    document.querySelectorAll('.wi-filters button').forEach(b => {
      b.addEventListener('click', () => setLock(b.dataset.key === 'all' ? lockKey : b.dataset.key));
    });
  }

  // ── Lifecycle ──────────────────────────────────────
  root.addEventListener('scroll', () => { root.scrollLeft = 0; root.scrollTop = 0; });
  let resizeT, lastW = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === lastW && innerWidth < 700) return;
    lastW = innerWidth;
    clearTimeout(resizeT); resizeT = setTimeout(layout, 150);
  });
  const io = new IntersectionObserver(([e]) => {
    const vis = e.isIntersecting && !document.hidden;
    if (vis && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    running = vis;
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    if (document.hidden) running = false;
  });

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    layout();
    io.observe(root);
    requestAnimationFrame(frame);
  });
})();
