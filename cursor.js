(() => {
  if (!matchMedia('(pointer: fine)').matches) return;
  const dot = document.createElement('div');
  dot.className = 'cursor';
  document.body.appendChild(dot);
  document.documentElement.classList.add('has-cursor');

  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    dot.classList.add('on');
  }, { passive: true });
  document.addEventListener('pointerleave', () => dot.classList.remove('on'));
  addEventListener('pointerdown', () => dot.classList.add('down'));
  addEventListener('pointerup', () => dot.classList.remove('down'));
  addEventListener('pointerover', e => {
    dot.classList.toggle('big', !!e.target.closest('a, button, [data-cursor]'));
  });

  (function follow() {
    cx += (x - cx) * 0.28;
    cy += (y - cy) * 0.28;
    dot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  })();
})();
