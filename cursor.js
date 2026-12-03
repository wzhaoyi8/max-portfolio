(() => {
  if (!matchMedia('(pointer: fine)').matches) return;
  const dot = document.createElement('div');
  dot.className = 'cursor';
  document.body.appendChild(dot);
  document.documentElement.classList.add('has-cursor');

  // a work's fields, e.g. data-tags="#379F64,#F76E49", colour the dot: one colour, or one slice per field
  const tint = tags => {
    const c = tags.split(',');
    if (c.length === 1) return c[0];
    const step = 360 / c.length;
    return `conic-gradient(${c.map((col, i) => `${col} ${i * step}deg ${(i + 1) * step}deg`).join(', ')})`;
  };

  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.classList.add('on'); }, { passive: true });
  document.addEventListener('pointerleave', () => dot.classList.remove('on'));
  addEventListener('pointerover', e => {
    const work = e.target.closest('[data-tags]');
    const link = !work && e.target.closest('a, button, [data-cursor]');
    dot.classList.toggle('tint', !!work);
    dot.classList.toggle('link', !!link);
    if (work) dot.style.setProperty('--lens', tint(work.dataset.tags));
  });

  (function follow() {
    cx += (x - cx) * 0.3;
    cy += (y - cy) * 0.3;
    dot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  })();
})();
