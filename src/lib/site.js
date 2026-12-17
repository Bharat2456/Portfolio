// Menu button.
const menu = document.querySelector('.menu-btn');
menu?.addEventListener('click', () => {
  const open = document.querySelector('.nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
