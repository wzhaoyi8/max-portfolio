(() => {
  const KEYS = {
    design:  { label: 'Design',  color: '#CAFFA6', lane: 0.26, sub: 'architecture · UI/UX · real estate · fabrication' },
    science: { label: 'Science', color: '#A9E0F1', lane: 0.52, sub: 'building science · geometry · finance · energy' },
    ai:      { label: 'AI',      color: '#CC3333', lane: 0.78, sub: 'machine learning · power grid · data centers' },
  };
  const ORDER = ['design', 'science', 'ai'];
  const S = 'images/score/';
  const WORKS = [
    { t: 'AerroTerra', s: 'TPMS ceramic façade farming system · Harvard Innovation Labs', k: ['design', 'science'], h: 'projects/aerroterra.html', slug: 'aerroterra' },
    { t: 'Wires or Storage?', s: 'Transmission congestion vs. battery storage · Harvard ES 215', k: ['science', 'ai'], h: 'projects/wires-or-storage.html', slug: 'wires-or-storage' },
    { t: 'In-Situ Addis Ababa', s: 'Modular waste upcycling · Asian Design Award Gold', k: ['design'], h: 'projects/addis-ababa.html', slug: 'addis-ababa' },
    { t: 'Latent Kiln', s: 'Vision models that read ceramics by dynasty and region', k: ['design', 'science', 'ai'], h: 'projects/latent-kiln.html', slug: 'latent-kiln' },
    { t: 'Eckel Art Enclave', s: 'Modular prefab bands for an artist residency', k: ['design'], h: 'projects/eckel-art-enclave.html', slug: 'eckel-art-enclave' },
    { t: 'Robotic Low Relief', s: 'Parametric surface to robotic carving · GSD', k: ['design', 'science'], h: 'projects/digital-ceramics.html', slug: 'robotic-low-relief' },
    { t: 'Newhouse III', s: 'HVAC, life-cycle assessment and Galapagos optimisation', k: ['science'], h: 'projects/newhouse.html', slug: 'newhouse' },
    { t: 'Il Symbiotico Museo', s: 'Nature reclaims Fascist architecture · Marsala, Sicily', k: ['design'], h: 'projects/il-symbiotico-museo.html', slug: 'il-symbiotico-museo' },
    { t: 'Geometry as Function', s: 'TPMS lattices that move liquid in microgravity · MIT 16.88J', k: ['design', 'science'], h: 'projects/geometry-as-function.html', slug: 'geometry-as-function' },
    { t: 'COLO Coffee', s: 'Pop-up and brand design workshop · Syracuse', k: ['design'], h: 'projects/colo-coffee.html', slug: 'colo-coffee' },
    { t: 'Nature Sanctum', s: 'A rainwater apparatus that cleanses the air · London', k: ['design', 'science'], h: 'projects/nature-sanctum.html', slug: 'nature-sanctum' },
    { t: 'Hope for Life', s: 'Primary school construction · Kigali, Rwanda', k: ['design'], h: 'projects/hope-for-life-kigali.html', slug: 'hope-for-life-kigali' },
    { t: 'Self-Build Houses', s: 'Robotic-arm self-build housing research · Kunshan', k: ['design', 'science'], h: 'projects/self-build-kunshan.html', slug: 'self-build-kunshan' },
    { t: "Rwanda's Odyssey", s: 'A 30-foot scroll of 130 years · exhibited in Syracuse and Tokyo', k: ['design'], h: 'projects/rwanda-odyssey.html', slug: 'rwanda-odyssey' },
    { t: 'The "Lotus"', s: 'Kinetic architecture · RoboticPlus.AI', k: ['design', 'science'], h: 'projects/lotus-roboticplus.html', slug: 'lotus' },
    { t: 'Kairalooro School', s: 'Primary school competition · Senegal', k: ['design'], h: 'projects/kairalooro-school.html', slug: 'kairalooro-school' },
    { t: 'On-Soil', s: 'Luffa as a building material that cleans soil', k: ['design', 'science'], h: 'projects/on-soil.html', slug: 'on-soil' },
    { t: 'Supergraphic', s: 'Light installation on the Erie Canal', k: ['design'], h: 'projects/supergraphic-erie-canal.html', slug: 'supergraphic-erie-canal' },
    { t: 'Have a Good Sleep', s: 'Virtual reality video artwork · Arezzo', k: ['design'], h: 'projects/have-a-good-sleep.html', slug: 'have-a-good-sleep' },
  ];
  const NOTES = {
    design: ['architecture', 'UI/UX', 'Rhino', 'Grasshopper', 'Revit', 'ceramics', 'robotic fabrication', 'landscape',
      'real estate development', 'Figma', 'Adobe CC', 'model making', 'branding', 'virtual reality', 'TouchDesigner', 'placemaking'],
    science: ['building science', 'HVAC', 'life-cycle assessment', 'energy modeling', 'Galapagos', 'TPMS geometry',
      'microgravity fluids', 'finance', 'real estate finance', 'capital markets', 'Python', 'pandas', 'ArcGIS',
      'climate risk', 'thermal comfort', 'Excel'],
    ai: ['PyTorch', 'ViT-B/32', 'ResNet-18', 'computer vision', 'machine learning', 'Python agents', 'data pipelines',
      'power grid', 'data centers', 'battery storage', 'transmission', 'electricity markets', 'React', 'automation', 'digital twin'],
  };
  const PHRASES = [
    ['design at the intersection of', 'design'],
    ['building intelligence,', 'science'],
    ['data infrastructure,', 'ai'],
    ['and climate value.', 'design'],
  ];

  const root = document.querySelector('.score');
  if (!root) return;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const cardsEl = root.querySelector('.score-cards');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FONT = getComputedStyle(document.body).fontFamily;
  const N = 9;
  const STEP = 4;

  let seed = 7;
  const rand = () => { seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const mod = (a, n) => ((a % n) + n) % n;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

  let W, H, dpr, GAP, L, CARD_W, IMG_H, CAP, GUTTER, FAN, WBASE, AUTO, mobile;
  const centers = {}, widths = {};
  let notes = [];

  // ── DOM ────────────────────────────────────────────
  const dots = keys => keys.map(k => `<i style="background:${KEYS[k].color}"></i>`).join('');
  WORKS.forEach((w, i) => {
    const a = document.createElement('a');
    a.className = 'score-card';
    a.href = w.h;
    a.draggable = false;
    a.dataset.i = i;
    const thumb = `${S}${w.slug}-thumb.webp`;
    a.innerHTML = `<div class="sc-img"><img class="sc-cover" src="${S}${w.slug}-cover.webp" alt="${w.t}" loading="lazy" draggable="false">` +
      (w.slug === 'geometry-as-function' ? '' : `<img class="sc-thumb" src="${thumb}" alt="" loading="lazy" draggable="false">`) +
      `</div><div class="sc-cap"><span class="sc-title"><span class="sc-dots">${dots(w.k)}</span>${w.t}</span><span class="sc-sub">${w.s}</span></div>`;
    cardsEl.appendChild(a);
    w.el = a;
  });

  const clefs = {};
  ORDER.forEach(k => {
    const b = document.createElement('button');
    b.className = 'clef';
    b.type = 'button';
    b.dataset.key = k;
    b.style.setProperty('--key', KEYS[k].color);
    b.innerHTML = `<span class="clef-word">${KEYS[k].label}</span><span class="clef-sub">${KEYS[k].sub}</span>`;
    root.appendChild(b);
    clefs[k] = b;
  });

  // ── State ──────────────────────────────────────────
  let scroll = 0, vel = 0, t = 0, last = performance.now();
  let hoverKey = null, lockKey = null, hoverCard = null, goTo = null;
  let dragging = false, dragX = 0, dragMoved = 0, running = true, paused = reduce;

  const activeKeys = () => {
    if (hoverCard) return hoverCard.k;
    const k = hoverKey || lockKey;
    return k ? [k] : null;
  };

  // ── Layout ─────────────────────────────────────────
  function laneY(k) { return H * KEYS[k].lane; }

  function catmull(P, x, h) {
    const n = P.length, j = Math.floor(x / h), u = x / h - j;
    const p0 = P[mod(j - 1, n)], p1 = P[mod(j, n)], p2 = P[mod(j + 1, n)], p3 = P[mod(j + 2, n)];
    return 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u);
  }

  function layout() {
    const r = root.getBoundingClientRect();
    const oldL = L;
    W = r.width; H = r.height;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    mobile = W < 700;
    GAP = mobile ? 210 : 310;
    CARD_W = mobile ? 128 : 180;
    IMG_H = Math.round(CARD_W * 2 / 3);
    CAP = mobile ? 26 : 30;
    GUTTER = mobile ? 122 : 190;
    FAN = mobile ? 110 : 230;
    WBASE = mobile ? 17 : 27;
    AUTO = reduce ? 0 : (mobile ? 18 : 26);
    L = WORKS.length * GAP;
    if (oldL) scroll = scroll * L / oldL;

    seed = 7;
    const n = WORKS.length, h = GAP / 2;
    const P = {}; ORDER.forEach(k => (P[k] = new Array(2 * n)));
    const minY = IMG_H / 2 + 16, maxY = H - IMG_H / 2 - CAP - 46;
    WORKS.forEach((w, i) => {
      const yp = clamp(w.k.reduce((s, k) => s + laneY(k), 0) / w.k.length + (rand() - 0.5) * H * 0.07, minY, maxY);
      w.x = (i + 0.5) * GAP;
      ORDER.forEach(k => {
        let y;
        if (w.k.includes(k)) y = yp;
        else {
          y = laneY(k) + (rand() - 0.5) * H * 0.08;
          if (y > yp) y = Math.max(y, yp + IMG_H / 2 + CAP + 18 + WBASE);
          else y = Math.min(y, yp - IMG_H / 2 - 18 - WBASE);
        }
        P[k][2 * i + 1] = y;
        P[k][mod(2 * i + 2, 2 * n)] = clamp(laneY(k) + (rand() - 0.5) * H * 0.3, WBASE + 10, H - WBASE - 10);
      });
    });
    const len = Math.ceil(L / STEP), sigma = GAP * 0.27;
    ORDER.forEach((k, ki) => {
      const c = new Float32Array(len), wd = new Float32Array(len);
      const cols = WORKS.filter(w => w.k.includes(k)).map(w => w.x);
      for (let s = 0; s < len; s++) {
        const x = s * STEP;
        c[s] = catmull(P[k], x, h);
        let wv = WBASE * (0.72 + 0.28 * Math.sin((x / 1150) * 2 * Math.PI + ki * 2.1));
        for (const cx of cols) {
          let dx = Math.abs(x - cx); dx = Math.min(dx, L - dx);
          if (dx < sigma * 3) wv *= 0.05 + 0.95 * (1 - Math.exp(-((dx / sigma) ** 2)));
        }
        wd[s] = wv;
      }
      centers[k] = c; widths[k] = wd;
    });

    ORDER.forEach(k => { clefs[k].style.top = laneY(k) + 'px'; });
    WORKS.forEach(w => { w.el.style.width = CARD_W + 'px'; });
    if (!notes.length) makeNotes();
  }

  function sample(arr, x) {
    const f = mod(x, L) / STEP, i = Math.floor(f), u = f - i, n = arr.length;
    return arr[i % n] * (1 - u) + arr[(i + 1) % n] * u;
  }
  const wave = (wx, tt) => 13 * Math.sin((wx / 900) * 2 * Math.PI + tt * 0.45) + 6 * Math.sin((wx / 380) * 2 * Math.PI - tt * 0.32);

  // y of strand kf (0..N-1, may be fractional) of bundle `key` at screen x
  function strandY(key, ki, kf, sx) {
    const wx = mod(sx + scroll, L);
    const wd = sample(widths[key], wx);
    const y = sample(centers[key], wx) + wave(wx, t) + (kf / (N - 1) * 2 - 1) * wd +
      2.2 * Math.sin(wx * 0.011 + t * 0.9 + kf * 0.55 + ki * 1.7) * (wd / WBASE);
    const s = smooth(GUTTER - 8, GUTTER + FAN, sx);
    return laneY(key) + (y - laneY(key)) * s;
  }

  // ── Notes: words that travel and hop between strands ──
  function makeNotes() {
    notes = [];
    seed = 99;
    ORDER.forEach((key, ki) => {
      NOTES[key].forEach((word, i) => {
        notes.push({ word, key, ki, wx: (i / NOTES[key].length + rand() * 0.04) * L, k: Math.floor(rand() * N), from: 0, to: 0, hopT: 1,
          next: 1 + rand() * 5, speed: 7 + rand() * 12, size: 0, phrase: false });
      });
    });
    PHRASES.forEach(([word, key], i) => {
      notes.push({ word, key, ki: ORDER.indexOf(key), wx: (0.05 + i * 0.09) * L, k: 4, from: 4, to: 4, hopT: 1, next: 1e9, speed: 11, phrase: true });
    });
    notes.forEach(n => { n.from = n.to = n.k; });
  }

  function measure(n) {
    const size = n.phrase ? (mobile ? 15 : 21) : (mobile ? 10 : 11);
    if (n.size === size && n.cw) return;
    n.size = size;
    ctx.font = `${n.phrase ? 400 : 500} ${size}px ${FONT}`;
    n.cw = [...n.word].map(ch => ctx.measureText(ch).width + (n.phrase ? 0.5 : 0.9));
    n.w = n.cw.reduce((a, b) => a + b, 0);
  }

  // ── Drawing ────────────────────────────────────────
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const act = activeKeys();
    const x0 = GUTTER - 10, dx = mobile ? 6 : 5;
    ORDER.forEach((key, ki) => {
      const on = !act || act.includes(key);
      ctx.strokeStyle = KEYS[key].color;
      ctx.globalAlpha = !act ? (key === 'ai' ? 0.85 : 0.6) : on ? 0.95 : 0.12;
      ctx.lineWidth = on && act ? 1.25 : 1;
      for (let k = 0; k < N; k++) {
        ctx.beginPath();
        for (let x = x0; x <= W + dx; x += dx) {
          const y = strandY(key, ki, k, x);
          x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    });

    ctx.textBaseline = 'alphabetic';
    for (const n of notes) {
      measure(n);
      let sx = mod(n.wx - scroll, L);
      if (sx > L - n.w - 40) sx -= L;
      if (sx + n.w < GUTTER || sx > W) continue;
      const on = !act || act.includes(n.key);
      const u = n.hopT < 1 ? n.hopT : 1;
      const kf = n.from + (n.to - n.from) * (u * u * (3 - 2 * u));
      const lift = n.hopT < 1 ? Math.sin(Math.PI * u) * (mobile ? 9 : 13) : 0;
      ctx.font = `${n.phrase ? 400 : 500} ${n.size}px ${FONT}`;
      ctx.fillStyle = n.phrase ? '#F7F9E1' : (n.key === 'ai' ? '#F08A80' : KEYS[n.key].color);
      let cx = sx;
      for (let c = 0; c < n.cw.length; c++) {
        const w = n.cw[c], mid = cx + w / 2;
        const fade = smooth(GUTTER, GUTTER + 70, mid);
        if (fade > 0.01) {
          const y = strandY(n.key, n.ki, kf, mid) - lift;
          const ang = Math.atan2(strandY(n.key, n.ki, kf, mid + 3) - strandY(n.key, n.ki, kf, mid - 3), 6);
          ctx.globalAlpha = fade * (on ? (n.phrase ? 0.95 : 0.9) : 0.15);
          ctx.save();
          ctx.translate(mid, y - (n.phrase ? 5 : 3));
          ctx.rotate(ang);
          ctx.fillText(n.word[c], -w / 2, 0);
          ctx.restore();
        }
        cx += w;
      }
    }
    ctx.globalAlpha = 1;
  }

  function placeCards() {
    const act = activeKeys();
    for (const w of WORKS) {
      let sx = mod(w.x - scroll, L) - CARD_W / 2;
      if (sx > L - GAP) sx -= L;
      const visible = sx > -CARD_W - 40 && sx < W + 40;
      w.el.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) continue;
      const key = w.k[0];
      const cy = strandY(key, ORDER.indexOf(key), (N - 1) / 2, sx + CARD_W / 2);
      const fade = smooth(GUTTER - 30, GUTTER + 110, sx);
      w.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${(cy - IMG_H / 2).toFixed(1)}px, 0)`;
      w.el.style.opacity = fade.toFixed(3);
      w.el.style.pointerEvents = fade < 0.4 ? 'none' : 'auto';
      w.el.classList.toggle('dim', !!act && !w.k.some(k => act.includes(k)));
    }
  }

  function step(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce) t += dt;
    const target = paused || hoverCard ? 0 : AUTO;
    if (goTo !== null) {
      let d = mod(goTo - scroll + L / 2, L) - L / 2;
      scroll += d * Math.min(1, dt * 5);
      if (Math.abs(d) < 0.5) goTo = null;
      vel = 0;
    } else if (!dragging) {
      vel += (target - vel) * Math.min(1, dt * 2.2);
      scroll += vel * dt;
    }
    scroll = mod(scroll, L);
    if (!reduce) {
      for (const n of notes) {
        n.wx = mod(n.wx + n.speed * dt, L);
        if (n.hopT < 1) { n.hopT += dt / 0.55; if (n.hopT >= 1) { n.from = n.to; n.hopT = 1; } }
        else if ((n.next -= dt) <= 0) {
          const dir = rand() < 0.5 ? -1 : 1, jump = rand() < 0.7 ? 1 : 2;
          n.to = clamp(n.from + dir * jump, 0, N - 1);
          if (n.to === n.from) n.to = n.from - dir * jump;
          n.hopT = 0; n.next = 2.2 + rand() * 3.4;
        }
      }
    }
    draw();
    placeCards();
    if (running) requestAnimationFrame(step);
  }

  // ── Interaction ────────────────────────────────────
  function setHoverCard(w) {
    hoverCard = w;
    WORKS.forEach(x => x.el.classList.toggle('on', x === w));
  }
  WORKS.forEach(w => {
    w.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setHoverCard(w); });
    w.el.addEventListener('pointerleave', () => { if (hoverCard === w) setHoverCard(null); });
    w.el.addEventListener('focus', () => { setHoverCard(w); goTo = w.x - W / 2; });
    w.el.addEventListener('blur', () => setHoverCard(null));
    w.el.addEventListener('click', e => { if (dragMoved > 6) e.preventDefault(); });
  });

  function setLock(k) {
    lockKey = lockKey === k ? null : k;
    ORDER.forEach(x => clefs[x].classList.toggle('on', x === lockKey));
    document.querySelectorAll('.wi-filters button').forEach(b => b.classList.toggle('on', b.dataset.key === (lockKey || 'all')));
    document.querySelectorAll('.wi-list li').forEach(li => { li.hidden = !!lockKey && !li.dataset.keys.split(' ').includes(lockKey); });
  }
  ORDER.forEach(k => {
    clefs[k].addEventListener('pointerenter', () => (hoverKey = k));
    clefs[k].addEventListener('pointerleave', () => (hoverKey = null));
    clefs[k].addEventListener('click', () => setLock(k));
  });

  root.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('.clef, .score-ctrl')) return;
    dragging = true; dragX = e.clientX; dragMoved = 0; vel = 0; goTo = null;
  });
  addEventListener('pointermove', e => {
    if (!dragging) return;
    const d = e.clientX - dragX;
    dragX = e.clientX;
    dragMoved += Math.abs(d);
    scroll -= d;
    vel = -d * 60;
  });
  addEventListener('pointerup', () => { dragging = false; });
  addEventListener('pointercancel', () => { dragging = false; });
  root.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      scroll += e.shiftKey ? e.deltaY : e.deltaX;
      goTo = null;
    }
  }, { passive: false });

  const ctrl = root.querySelector('.score-ctrl');
  ctrl.querySelector('[data-act=prev]').addEventListener('click', () => { goTo = scroll - GAP * 2; });
  ctrl.querySelector('[data-act=next]').addEventListener('click', () => { goTo = scroll + GAP * 2; });
  const playBtn = ctrl.querySelector('[data-act=play]');
  const syncPlay = () => { playBtn.textContent = paused ? '▶' : '❚❚'; playBtn.setAttribute('aria-label', paused ? 'Play the score' : 'Pause the score'); };
  playBtn.addEventListener('click', () => { paused = !paused; syncPlay(); });
  syncPlay();

  // ── Index list ─────────────────────────────────────
  const list = document.querySelector('.wi-list');
  if (list) {
    WORKS.forEach((w, i) => {
      const li = document.createElement('li');
      li.dataset.keys = w.k.join(' ');
      li.innerHTML = `<a href="${w.h}"><span class="wi-num">${String(i + 1).padStart(2, '0')}</span>` +
        `<span class="wi-title">${w.t}</span><span class="wi-sub">${w.s}</span><span class="wi-dots">${dots(w.k)}</span></a>`;
      li.firstChild.addEventListener('pointerenter', () => { goTo = w.x - W / 2; setHoverCard(w); });
      li.firstChild.addEventListener('pointerleave', () => setHoverCard(null));
      list.appendChild(li);
    });
    document.querySelectorAll('.wi-filters button').forEach(b => {
      b.addEventListener('click', () => setLock(b.dataset.key === 'all' ? lockKey : b.dataset.key));
    });
  }

  // ── Lifecycle ──────────────────────────────────────
  root.addEventListener('scroll', () => { root.scrollLeft = 0; root.scrollTop = 0; });
  let resizeT;
  addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(layout, 120); });
  const io = new IntersectionObserver(([e]) => {
    const vis = e.isIntersecting && !document.hidden;
    if (vis && !running) { running = true; last = performance.now(); requestAnimationFrame(step); }
    running = vis;
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !running) { running = true; last = performance.now(); requestAnimationFrame(step); }
    if (document.hidden) running = false;
  });

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    layout();
    scroll = mod(-GUTTER - FAN * 0.4, L);
    vel = AUTO;
    io.observe(root);
    requestAnimationFrame(step);
  });
})();
