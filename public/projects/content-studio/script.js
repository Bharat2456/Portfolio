(() => {
  // Where "All projects" goes. Change this one line to match your portfolio.
  const PROJECTS_URL = '/projects/';
  document.querySelectorAll('#backLink, #backLink2').forEach((a) => { a.setAttribute('href', PROJECTS_URL); });

  // Screenshot viewer
  const lb = document.getElementById('lb'); if (!lb || !lb.showModal) return;
  const img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
  const items = [...document.querySelectorAll('.zoom')]; let cur = 0;
  const show = (i) => { cur = (i + items.length) % items.length; const b = items[cur]; img.src = b.dataset.full; img.alt = b.querySelector('img').alt; cap.textContent = b.dataset.cap || ''; };
  items.forEach((b, i) => b.addEventListener('click', () => { show(i); lb.showModal(); }));
  lb.querySelector('.lb-close').onclick = () => lb.close();
  lb.querySelector('.prev').onclick = () => show(cur - 1);
  lb.querySelector('.next').onclick = () => show(cur + 1);
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });

  // Gentle reveal on scroll (skipped when the visitor prefers less motion)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const els = document.querySelectorAll('.shot, .card, .card-shot, .phone, .stats > div, .chapter-head');
    els.forEach((e) => e.classList.add('rv'));
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
  }
})();
