/* Total Fitness Studio — motion layer. transform/opacity only.
   Demo by ARO Solutions. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mark JS on so reveal styles only apply when we can undo them. */
  if (!reduce) root.classList.add('js');

  /* ---- sticky header condense ---- */
  var hdr = document.getElementById('hdr');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      hdr.classList.toggle('is-stuck', window.scrollY > 24);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- scroll reveal ---- */
  var targets = document.querySelectorAll('.js-r, .clock');

  if (reduce || !('IntersectionObserver' in window)) {
    for (var i = 0; i < targets.length; i++) targets[i].classList.add('is-in');
    return;
  }

  /* Stagger: explicit via data-r (hero sequence), otherwise by DOM order in group. */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var d = el.getAttribute('data-r');
      if (d === null) {
        var sibs = el.parentNode ? el.parentNode.children : [];
        var n = 0;
        for (var j = 0; j < sibs.length; j++) {
          if (sibs[j] === el) break;
          if (sibs[j].classList.contains('js-r')) n++;
        }
        d = Math.min(n, 5);
      }
      el.style.setProperty('--d', d);
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  for (var k = 0; k < targets.length; k++) io.observe(targets[k]);
})();
