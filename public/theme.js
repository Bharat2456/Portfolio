// Runs before the page paints, so there is no flash of the wrong colours. Dark is the default.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try { if (localStorage.getItem('theme') === 'light') root.dataset.theme = 'light'; } catch (e) {}
})();
