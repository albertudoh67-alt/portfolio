// backtotop.js - shows a "back to top" button after scrolling down
(function () {
  var btn = document.getElementById('back-to-top');
  if (!btn) return;

  function toggle() {
    btn.hidden = window.scrollY < 400;
  }

  btn.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('main').focus({ preventScroll: true });
  });

  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
})();