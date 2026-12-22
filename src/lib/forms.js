// Sends the contact form to the form service without leaving the page.
// Safety: honeypot field, short cool-down between sends, length limits, no HTML is ever inserted into the page.
const COOLDOWN_MS = 30000;
let lastSent = 0;
document.querySelectorAll('form[data-form]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');
    const say = (text) => { status.textContent = text; };
    // Honeypot: people never see this field, bots often fill it. Pretend success, send nothing.
    if (form.elements._gotcha && form.elements._gotcha.value) { form.reset(); say(form.dataset.ok); return; }
    if (!form.dataset.ready) { say(form.dataset.off); return; }
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (Date.now() - lastSent < COOLDOWN_MS) { say(form.dataset.wait || 'Please wait a moment before sending again.'); return; }
    // Only ever post to the form service, whatever the page says.
    if (!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(form.action)) { say(form.dataset.fail); return; }
    button.disabled = true;
    say(form.dataset.sending);
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
        credentials: 'omit', redirect: 'error', referrerPolicy: 'strict-origin-when-cross-origin',
      });
      if (!response.ok) throw new Error(String(response.status));
      lastSent = Date.now();
      form.reset();
      say(form.dataset.ok);
    } catch {
      say(form.dataset.fail);
    } finally {
      button.disabled = false;
    }
  });
});
