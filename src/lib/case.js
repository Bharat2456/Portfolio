// Click-to-load video and the screenshot lightbox.
document.querySelector('[data-youtube]')?.addEventListener('click', (event) => {
  const button = event.currentTarget;
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.youtube}?autoplay=1`;
  frame.title = button.dataset.title;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  button.replaceWith(frame);
  frame.focus();
});

const dialog = document.querySelector('dialog.lightbox');
if (dialog) {
  const links = [...document.querySelectorAll('[data-shot]')];
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('p');
  let current = 0;
  const show = (i) => {
    current = (i + links.length) % links.length;
    image.src = links[current].href;
    image.alt = links[current].querySelector('img').alt;
    caption.textContent = links[current].dataset.caption;
  };
  links.forEach((link, i) => link.addEventListener('click', (event) => {
    event.preventDefault();
    show(i);
    dialog.showModal();
  }));
  dialog.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}
