(() => {
  // the three fields; the cursor takes these colours over a work (see cursor.js)
  const KEYS = {
    design: { label: 'Design',     color: '#379F64' },
    tech:   { label: 'Technology', color: '#1963C0' },
    ai:     { label: 'AI',         color: '#F76E49' },
  };
  const S = 'images/score/';
  // newest first; ongoing work (AerroTerra) counts as now
  const WORKS = [
    { t: 'Geometry as Function', y: 'Fall 2026', s: 'TPMS lattices that move liquid in microgravity · MIT 16.88J', k: ['design', 'tech'], h: 'projects/geometry-as-function.html', slug: 'geometry-as-function' },
    { t: 'Power System Term Project', y: 'Fall 2026', s: 'Wires or storage? Transmission congestion vs. battery storage · Harvard ES 215', k: ['tech', 'ai'], h: 'projects/wires-or-storage.html', slug: 'wires-or-storage' },
    { t: 'AerroTerra', y: '2025 – now', s: 'TPMS ceramic façade farming system · Harvard Innovation Labs', k: ['design', 'tech'], h: 'projects/aerroterra.html', slug: 'aerroterra' },
    { t: 'Robotic Low Relief', y: 'Spring 2026', s: 'Parametric surface to robotic carving · GSD', k: ['design', 'tech'], h: 'projects/digital-ceramics.html', slug: 'robotic-low-relief' },
    { t: 'Latent Kiln', y: 'Fall 2025', s: 'Vision models that read ceramics by dynasty and region', k: ['design', 'tech', 'ai'], h: 'projects/latent-kiln.html', slug: 'latent-kiln' },
    { t: 'COLO Coffee', y: 'Winter 2024', s: 'Pop-up and brand design workshop · Syracuse', k: ['design'], h: 'projects/colo-coffee.html', slug: 'colo-coffee' },
    { t: 'In-Situ Addis Ababa', y: 'Fall 2024', s: 'Modular waste upcycling · Asian Design Award Gold', k: ['design'], h: 'projects/addis-ababa.html', slug: 'addis-ababa' },
    { t: 'Nature Sanctum', y: 'Fall 2024', s: 'A rainwater apparatus that cleanses the air · London', k: ['design', 'tech'], h: 'projects/nature-sanctum.html', slug: 'nature-sanctum' },
    { t: 'Supergraphic', y: 'Fall 2024', s: 'Light installation on the Erie Canal', k: ['design'], h: 'projects/supergraphic-erie-canal.html', slug: 'supergraphic-erie-canal' },
    { t: 'The "Lotus"', y: 'Summer 2024', s: 'Kinetic architecture · RoboticPlus.AI', k: ['design', 'tech'], h: 'projects/lotus-roboticplus.html', slug: 'lotus' },
    { t: 'Eckel Art Enclave', y: 'Spring 2024', s: 'Modular prefab bands for an artist residency', k: ['design'], h: 'projects/eckel-art-enclave.html', slug: 'eckel-art-enclave' },
    { t: 'Newhouse III', y: 'Spring 2024', s: 'HVAC, life-cycle assessment and Galapagos optimisation', k: ['tech'], h: 'projects/newhouse.html', slug: 'newhouse' },
    { t: "Rwanda's Odyssey", y: '2023 – 24', s: 'A 30-foot scroll of 130 years · exhibited in Syracuse and Tokyo', k: ['design'], h: 'projects/rwanda-odyssey.html', slug: 'rwanda-odyssey' },
    { t: 'Self-Build Houses', y: '2023 – 24', s: 'Robotic-arm self-build housing research · Kunshan', k: ['design', 'tech'], h: 'projects/self-build-kunshan.html', slug: 'self-build-kunshan' },
    { t: 'Hope for Life', y: 'Summer 2023', s: 'Primary school construction · Kigali, Rwanda', k: ['design'], h: 'projects/hope-for-life-kigali.html', slug: 'hope-for-life-kigali' },
    { t: 'Kairalooro School', y: 'Summer 2023', s: 'Primary school competition · Senegal', k: ['design'], h: 'projects/kairalooro-school.html', slug: 'kairalooro-school' },
    { t: 'Il Symbiotico Museo', y: 'Spring 2023', s: 'Nature reclaims Fascist architecture · Marsala, Sicily', k: ['design'], h: 'projects/il-symbiotico-museo.html', slug: 'il-symbiotico-museo' },
    { t: 'Have a Good Sleep', y: 'Spring 2023', s: 'Virtual reality video artwork · Arezzo', k: ['design'], h: 'projects/have-a-good-sleep.html', slug: 'have-a-good-sleep' },
    { t: 'On-Soil', y: 'Spring 2022', s: 'Luffa as a building material that cleans soil', k: ['design', 'tech'], h: 'projects/on-soil.html', slug: 'on-soil' },
  ];

  const grid = document.querySelector('.works-grid');
  if (!grid) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // "arrange by field" groups: design only, design × technology, then the technology / AI work
  const GROUPS = [
    { id: 'd', label: [['design']], test: w => w.k.length === 1 && w.k[0] === 'design' },
    { id: 'dt', label: [['design'], ['tech']], test: w => w.k.length === 2 && w.k.includes('design') && w.k.includes('tech') },
    { id: 'ta', join: '&', label: [['tech'], ['ai']], test: w => w.k.includes('ai') || (w.k.length === 1 && w.k[0] === 'tech') },
  ];
  const word = k => `<span style="color:${KEYS[k].color}">${KEYS[k].label}</span>`;
  GROUPS.forEach(g => {
    const li = document.createElement('li');
    li.className = 'group-label';
    li.setAttribute('aria-hidden', 'true');
    li.innerHTML = g.label.map(([k]) => word(k)).join(` <i>${g.join || '×'}</i> `);
    g.el = li;
  });

  WORKS.forEach((w, i) => {
    const li = document.createElement('li');
    li.className = 'tile';
    li.dataset.keys = w.k.join(' ');
    li.innerHTML =
      `<a href="${w.h}" data-tags="${w.k.map(k => KEYS[k].color).join(',')}">` +
        `<span class="tile-img">` +
          `<img class="tile-cover" src="${S}${w.slug}-cover.webp" alt="${w.t}" loading="lazy">` +
          `<img class="tile-thumb" src="${S}${w.slug}-thumb.webp" alt="" loading="lazy">` +
        `</span>` +
        `<span class="tile-cap"><span class="tile-title">${w.t}</span><span class="tile-year">${w.y}</span></span>` +
        `<span class="tile-sub">${w.s}</span>` +
      `</a>`;
    Object.assign(w, { el: li, i });
  });

  // ── arrange + filter, with every work gliding from where it was to where it lands ──
  let sort = 'time', key = 'all';
  function arrange() {
    const items = [...grid.children].filter(el => el.isConnected);
    const before = new Map(items.map(el => [el, el.getBoundingClientRect()]));

    const show = w => key === 'all' || w.k.includes(key);
    let order;
    if (sort === 'field') order = GROUPS.flatMap(g => [g, ...WORKS.filter(g.test)]);
    else order = WORKS;
    grid.replaceChildren(...order.map(o => o.el || o));
    WORKS.forEach(w => { w.el.hidden = !show(w); });
    // a group heading only shows when its group has something visible
    GROUPS.forEach(g => { g.el.hidden = !WORKS.some(w => g.test(w) && show(w)); });

    if (reduce) return;
    [...grid.children].forEach((el, n) => {
      if (el.hidden) return;
      const a = before.get(el), b = el.getBoundingClientRect();
      const anim = a && a.width
        ? [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }]
        : [{ opacity: 0, transform: 'translateY(18px) scale(0.97)' }, { opacity: 1, transform: 'none' }];
      el.animate(anim, { duration: 620, delay: a && a.width ? 0 : 40 + n * 18, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' });
    });
  }

  const sortBtns = document.querySelectorAll('.works-sort button');
  sortBtns.forEach(b => b.addEventListener('click', () => {
    sort = b.dataset.sort;
    sortBtns.forEach(x => x.classList.toggle('on', x === b));
    grid.classList.toggle('by-field', sort === 'field');
    arrange();
  }));
  const keyBtns = document.querySelectorAll('.works-filters button');
  keyBtns.forEach(b => b.addEventListener('click', () => {
    key = b.classList.contains('on') && b.dataset.key !== 'all' ? 'all' : b.dataset.key;
    keyBtns.forEach(x => x.classList.toggle('on', x.dataset.key === key));
    arrange();
  }));

  // ── hover: the cover tilts toward the cursor; works sharing no field with it step back ──
  if (fine) WORKS.forEach(w => {
    const a = w.el.firstChild, img = a.firstChild;
    a.addEventListener('pointerenter', () => {
      grid.classList.add('hovering');
      WORKS.forEach(o => o.el.classList.toggle('kin', o.k.some(k => w.k.includes(k))));
    });
    a.addEventListener('pointermove', e => {
      if (reduce) return;
      const r = img.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      img.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) scale(1.02)`;
    });
    a.addEventListener('pointerleave', () => {
      img.style.transform = '';
      grid.classList.remove('hovering');
    });
  });

  // first arrival: the works rise in, in reading order, once the grid comes into view
  grid.replaceChildren(...WORKS.map(w => w.el));
  if (reduce || !('IntersectionObserver' in window)) return;
  grid.classList.add('waiting');
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    grid.classList.remove('waiting');
    WORKS.forEach((w, n) => w.el.animate(
      [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }],
      { duration: 760, delay: n * 45, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' }));
  }, { threshold: 0.05 });
  io.observe(grid);
})();
