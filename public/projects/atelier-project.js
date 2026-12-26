/* Shared by every project page. Reads the theme chosen on the main site and
   applies it here, and adds a small Light/Dark switch to the top bar. */
(function () {
  var root = document.documentElement;
  function read() { try { return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } }
  function apply(t) { root.setAttribute('data-theme', t); }
  apply(read());
  document.addEventListener('DOMContentLoaded', function () {
    var top = document.querySelector('.top');
    if (!top) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pj-theme';
    function label() { var l = root.getAttribute('data-theme') === 'light'; b.textContent = l ? 'Dark theme' : 'Light theme'; b.setAttribute('aria-label', l ? 'Switch to the dark theme' : 'Switch to the light theme'); }
    label();
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      apply(next); try { localStorage.setItem('theme', next); } catch (e) {} label();
    });
    top.appendChild(b);
  });
  // Light theme: shrink the big project name until it fits its column on one line.
  function fit() {
    var h = document.querySelector('h1'); if (!h) return;
    h.style.fontSize = '';
    if (root.getAttribute('data-theme') !== 'light') return;
    var parent = h.parentElement, max = parent.clientWidth, size = parseFloat(getComputedStyle(h).fontSize), n = 0;
    h.style.whiteSpace = 'nowrap'; h.style.display = 'inline-block';
    while (h.scrollWidth > max && size > 28 && n++ < 60) { size *= 0.94; h.style.fontSize = size + 'px'; }
  }
  window.addEventListener('load', fit); window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  new MutationObserver(fit).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('storage', function (e) { if (e.key === 'theme') apply(read()); });
})();
