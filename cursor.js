(() => {
  if (!matchMedia('(pointer: fine)').matches) return;
  const dot = document.createElement('div');
  dot.className = 'cursor';
  document.body.appendChild(dot);
  document.documentElement.classList.add('has-cursor');

  // a work's tag colours, e.g. data-tags="#CAFFA6,#CC3333", become one lens split into slices
  const lens = tags => {
    const c = tags.split(',');
    if (c.length === 1) return c[0];
    const step = 360 / c.length;
    return `conic-gradient(from 45deg, ${c.map((col, i) => `${col} ${i * step}deg ${(i + 1) * step}deg`).join(', ')})`;
  };

  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.classList.add('on'); }, { passive: true });
  document.addEventListener('pointerleave', () => dot.classList.remove('on'));
  addEventListener('pointerover', e => {
    const work = e.target.closest('[data-tags]');
    const link = !work && e.target.closest('a, button, [data-cursor]');
    dot.classList.toggle('lens', !!work);
    dot.classList.toggle('link', !!link);
    if (work) dot.style.setProperty('--lens', lens(work.dataset.tags));
  });

  (function follow() {
    cx += (x - cx) * 0.3;
    cy += (y - cy) * 0.3;
    dot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  })();
})();
