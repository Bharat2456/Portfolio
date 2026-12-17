// Moves the project cards along a DNA-shaped path around the crown.
// Front of the helix travels left to right; the back passes behind the crown.
const helix = document.querySelector('[data-helix]');
if (helix) {
  const SECONDS_PER_LOOP = 30; // bigger = slower
  const TURNS = 1.5;
  const nodes = [...helix.querySelectorAll('[data-node]')];
  const back = helix.querySelector('.strand.back').getContext('2d');
  const front = helix.querySelector('.strand.front').getContext('2d');
  const button = document.querySelector('[data-motion]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-on-dark').trim();

  let width = 0, height = 0, radius = 0, rise = 0;
  let progress = 1 / 6, last = 0;
  let paused = reduced, hovering = false, focused = false, visible = true;

  // s runs from 0 (bottom of the helix) to 1 (top).
  const angle = (s) => TURNS * 2 * Math.PI * (s - 0.5) - Math.PI / 2;
  const point = (s, shift = 0) => {
    const a = angle(s) + shift;
    return { x: -Math.cos(a) * radius, y: (0.5 - s) * rise, z: Math.sin(a) };
  };
  const fade = (s) => Math.max(0, Math.min(1, Math.min(s, 1 - s) / 0.08));
  const wrap = (v) => ((v % 1) + 1) % 1;

  function line(ctx, a, b, color, alpha, thickness) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(width / 2 + a.x, height / 2 + a.y);
    ctx.lineTo(width / 2 + b.x, height / 2 + b.y);
    ctx.stroke();
  }

  function draw() {
    back.clearRect(0, 0, width, height);
    front.clearRect(0, 0, width, height);
    // the "base pairs" between the two strands, always behind the crown
    for (let i = 0; i < 18; i++) {
      const s = wrap(i / 18 + progress);
      const a = point(s), b = point(s, Math.PI), middle = { x: 0, y: a.y };
      line(back, a, middle, accent, 0.35 * fade(s), 4);
      line(back, middle, b, '#f3ebe8', 0.15 * fade(s), 4);
    }
    // the two ribbons
    for (const shift of [0, Math.PI]) {
      for (let i = 0; i < 120; i++) {
        const s = i / 120, a = point(s, shift), b = point(s + 1 / 120, shift);
        const near = (a.z + 1) / 2;
        // thin out the ribbon where it crosses the face of the crown
        const clear = a.z > 0 ? 0.25 + 0.75 * Math.min(1, Math.abs(a.x) / (radius || 1)) : 1;
        line(a.z > 0 ? front : back, a, b, accent, fade(s) * clear * (0.25 + near * 0.55), 2 + near * 6);
      }
    }
  }

  function place() {
    nodes.forEach((node, i) => {
      const s = wrap(i / nodes.length + progress);
      const p = point(s);
      const near = (p.z + 1) / 2;
      const scale = 0.62 + near * 0.38;
      node.style.transform = `translate(-50%, -50%) translate(${p.x}px, ${p.y}px) scale(${scale})`;
      node.style.zIndex = p.z > 0 ? 60 + Math.round(p.z * 30) : 10 + Math.round(near * 30);
      node.style.opacity = fade(s);
      node.style.filter = p.z > 0 ? '' : `brightness(${0.45 + near * 0.7})`;
      node.style.pointerEvents = fade(s) < 0.5 ? 'none' : '';
    });
  }

  const render = () => { draw(); place(); };

  function resize() {
    width = helix.clientWidth;
    height = helix.clientHeight;
    const card = nodes[0]?.offsetWidth ?? 0;
    const cardHeight = nodes[0]?.offsetHeight ?? 0;
    radius = Math.max(0, Math.min(310, (width - card) / 2));
    rise = Math.max(0, height - cardHeight * 0.8);
    const ratio = Math.min(2, devicePixelRatio || 1);
    for (const ctx of [back, front]) {
      ctx.canvas.width = width * ratio;
      ctx.canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineCap = 'round';
    }
    render();
  }

  function tick(now) {
    const delta = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!paused && !hovering && !focused && visible) {
      progress = wrap(progress + delta / SECONDS_PER_LOOP);
      render();
    }
    requestAnimationFrame(tick);
  }

  const label = () => {
    if (button) button.textContent = paused ? button.dataset.play : button.dataset.pause;
    document.documentElement.classList.toggle('motion-paused', paused);
  };
  button?.addEventListener('click', () => { paused = !paused; label(); });

  nodes.forEach((node, i) => {
    node.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
    node.addEventListener('pointerleave', () => { hovering = false; });
    // Keyboard users: bring the focused card to the front and hold it there.
    node.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible')) return;
      focused = true;
      progress = wrap(5 / 6 - i / nodes.length);
      render();
    });
    node.addEventListener('focusout', () => { focused = false; });
  });

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(helix);
  new ResizeObserver(resize).observe(helix);
  label();
  resize();
  requestAnimationFrame((now) => { last = now; requestAnimationFrame(tick); });
}
