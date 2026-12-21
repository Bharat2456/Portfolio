// Runs before the page paints: marks JavaScript as on and applies the saved theme.
// The default is dark. The choice is kept only in this browser.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var theme = 'dark';
  try { if (localStorage.getItem('theme') === 'light') theme = 'light'; } catch (e) {}
  root.dataset.theme = theme;
  try { if (localStorage.getItem('motion') === 'off') root.classList.add('motion-paused'); } catch (e) {}
})();
