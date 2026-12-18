// Moves your name and your projects along a ring that passes behind the crown.
// Everything enters on the right, shrinks as it goes behind the crown, and leaves on the left.
const stage = document.querySelector('[data-orbit]');
if (stage) {
  const ARC = (150 * Math.PI) / 180; // how much of the ring is visible
  const SPEED = 50;                  // pixels per second. Bigger = faster.
  const rings = [...stage.querySelectorAll('[data-ring]')].map((el) => ({
    el, lane: Number(el.dataset.lane), spread: el.dataset.spread === 'yes',
    items: [...el.querySelectorAll('[data-item]')], offset: 0, pos: [], L: 0, margin: 0,
  }));
  const button = document.querySelector('[data-motion]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = reduced, hovering = false, focused = false, visible = true;
  let distance = 0, last = 0, H = 0, R = 0, W = 0;

  const wrap = (v, L) => ((v % L) + L) % L;
  
  function measure() {
    const width = stage.clientWidth;
    H = stage.clientHeight;
    R = Math.min(width / 2 / Math.sin(ARC / 2), 640);
    W = R * ARC;
    for (const ring of rings) {
      const lens = ring.items.map((el) => el.offsetWidth);
      ring.margin = Math.max(...lens, 1);
      const sum = lens.reduce((a, b) => a + b, 0);
      ring.L = Math.max(sum, W + ring.margin * 2);
      // Projects are spread evenly round the ring. Name letters stay tight.
      const gap = ring.spread ? (ring.L - sum) / lens.length : 0;
      let x = 0;
      const centres = lens.map((len) => { const centre = x + len / 2; x += len + gap; return centre; });
      // Items move right to left, so the first one must sit furthest left: it reads in the right order.
      ring.pos = centres.map((c) => x - c);
    }
    update();
  }

  function update() {
    const maxAngle = Math.sin(ARC / 2);
    for (const ring of rings) {
      ring.items.forEach((el, i) => {
        const p = wrap(ring.pos[i] + distance + ring.offset, ring.L) - ring.margin;
        const t = p / W;
        // Items are only switched on while they are on the visible part of the ring.
        // The soft fade at the left and right edges is done by a mask in the stylesheet.
        const fade = t > -0.04 && t < 1.04 ? 1 : 0;
        if (!fade) { el.style.opacity = '0'; el.style.pointerEvents = 'none'; return; }
        const a = ARC / 2 - p / R;                 // angle round the ring: right side first
        const s = Math.sin(a), c = Math.cos(a);
        const edge = Math.abs(s) / maxAngle;       // 0 behind the crown, 1 at the far left and right
        const x = R * s;
        const y = ring.lane * H - 0.05 * H * c;    // the far part of the ring sits a little higher
        const z = -R * c * 1.05;                    // the middle is the furthest from you
        const sx = 0.78 + 0.22 * edge, sy = 0.66 + 0.34 * edge;
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(-a * 28).toFixed(1)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)}) translate(-50%,-50%)`;
        const floor = el.classList.contains('node') ? 0.72 : 0.4; // project cards stay easy to read
        el.style.opacity = (fade * (floor + (1 - floor) * Math.min(1, edge * 1.4))).toFixed(3);
        el.style.pointerEvents = el.classList.contains('node') ? '' : 'none';
      });
    }
  }

  function tick(now) {
    const delta = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!paused && !hovering && !focused && visible) { distance += delta * SPEED; update(); }
    requestAnimationFrame(tick);
  }

  const label = () => {
    if (button) button.textContent = paused ? button.dataset.play : button.dataset.pause;
    document.documentElement.classList.toggle('motion-paused', paused);
  };
  button?.addEventListener('click', () => { paused = !paused; label(); });

  for (const ring of rings) {
    ring.items.forEach((el, i) => {
      if (!el.classList.contains('node')) return;
      el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
      el.addEventListener('pointerleave', () => { hovering = false; });
      // Keyboard: bring the focused project to the right side of the ring, in clear view, and hold it.
      el.addEventListener('focusin', (e) => {
        if (!e.target.matches(':focus-visible')) return;
        focused = true;
        ring.offset = wrap(W * 0.2 + ring.margin - ring.pos[i] - distance, ring.L);
        update();
      });
      el.addEventListener('focusout', () => { focused = false; });
    });
  }

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(stage);
  new ResizeObserver(measure).observe(stage);
  document.fonts?.ready.then(measure);
  label();
  measure();
  // Start with the name nicely in view.
  distance = W * 0.28;
  update();
  requestAnimationFrame((now) => { last = now; requestAnimationFrame(tick); });
}
