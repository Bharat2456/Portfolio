// Sends the contact and sign-up forms to the form service without leaving the page.
document.querySelectorAll('form[data-form]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');
    const say = (text) => { status.textContent = text; };
    // Honeypot: people never see this field, bots often fill it.
    if (form.elements._gotcha.value) { form.reset(); say(form.dataset.ok); return; }
    if (!form.dataset.ready) { say(form.dataset.off); return; }
    button.disabled = true;
    say(form.dataset.sending);
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      say(form.dataset.ok);
    } catch {
      say(form.dataset.fail);
    } finally {
      button.disabled = false;
    }
  });
});
