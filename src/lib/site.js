// Menu button and light/dark switch.
const menu = document.querySelector('.menu-btn');
menu?.addEventListener('click', () => {
  const open = document.querySelector('.nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
const toggle = document.querySelector('[data-theme-toggle]');
const syncToggle = () => toggle?.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'light'));
syncToggle();
toggle?.addEventListener('click', () => {
  const root = document.documentElement;
  const light = root.dataset.theme !== 'light';
  if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
  syncToggle();
});
