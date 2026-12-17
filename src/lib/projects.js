// Filter buttons on the Projects page. Without JavaScript all projects simply stay visible.
const chosen = { status: '', tech: '' };
const cards = [...document.querySelectorAll('[data-card]')];
const count = document.querySelector('[data-count]');
const none = document.querySelector('[data-none]');
document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.filter;
    chosen[key] = button.dataset.value;
    document.querySelectorAll(`[data-filter="${key}"]`).forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    let shown = 0;
    cards.forEach((card) => {
      const ok = (!chosen.status || card.dataset.status === chosen.status) &&
        (!chosen.tech || JSON.parse(card.dataset.tech).includes(chosen.tech));
      card.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = String(shown);
    none.hidden = shown > 0;
  });
});
