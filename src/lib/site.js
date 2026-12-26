// Menu button, theme switch, motion switch, header shadow.
const root = document.documentElement;
const menu = document.querySelector('.menu-btn');
menu?.addEventListener('click', () => {
  const open = document.querySelector('.nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

const themeBtn = document.querySelector('[data-theme-btn]');
const paintTheme = () => {
  const light = root.dataset.theme === 'light';
  themeBtn?.setAttribute('aria-label', light ? themeBtn.dataset.toDark : themeBtn.dataset.toLight);
  themeBtn?.setAttribute('aria-pressed', String(light));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#e7e5e0' : '#070304');
};
themeBtn?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const swap = () => { root.dataset.theme = next; paintTheme(); };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(swap); else swap();
  try { localStorage.setItem('theme', next); } catch (e) {}
});
paintTheme();

const motionBtn = document.querySelector('[data-motion]');
const paintMotion = () => {
  const off = root.classList.contains('motion-paused');
  motionBtn?.setAttribute('aria-pressed', String(off));
  motionBtn?.setAttribute('aria-label', off ? motionBtn.dataset.play : motionBtn.dataset.pause);
};
motionBtn?.addEventListener('click', () => {
  const off = root.classList.toggle('motion-paused');
  try { localStorage.setItem('motion', off ? 'off' : 'on'); } catch (e) {}
  paintMotion();
});
paintMotion();

const head = document.querySelector('.site-head');
const onScroll = () => head?.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// "Reveal email": builds the address only when clicked (keeps it away from spam robots).
document.querySelectorAll('button.rm').forEach((btn) => {
  btn.addEventListener('click', () => {
    const address = `${btn.dataset.u}@${btn.dataset.d}`;
    const a = document.createElement('a');
    a.href = `mailto:${address}`;
    a.rel = 'noopener noreferrer';
    const ci = btn.querySelector('.ci');
    if (ci) a.append(ci);
    a.append(document.createTextNode(address));
    btn.replaceWith(a);
    a.focus();
  });
});
