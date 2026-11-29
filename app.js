(function () {
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var progress = document.getElementById('progress');
  var gears = Array.prototype.slice.call(document.querySelectorAll('[data-gear]'));
  var heroBg = document.querySelector('.hero-bg');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (reduce) return;
    gears.forEach(function (g) {
      var r = g.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      var dir = parseFloat(g.getAttribute('data-dir')) || 1;
      var sp = parseFloat(g.getAttribute('data-speed')) || 0.1;
      g.style.transform = 'rotate(' + (y * sp * dir).toFixed(2) + 'deg)';
    });
    if (heroBg && y < window.innerHeight * 1.2) heroBg.style.marginTop = (y * 0.25).toFixed(1) + 'px';
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  frame();

  if (!reduce && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var b = c.getBoundingClientRect();
        var x = (e.clientX - b.left) / b.width - 0.5;
        var y = (e.clientY - b.top) / b.height - 0.5;
        c.style.transform = 'perspective(600px) rotateX(' + (-y * 8).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg) translateY(-4px)';
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }

  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  var lb = document.getElementById('lb');
  var lbImg = lb.querySelector('img');
  function close() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var shot = e.target.closest('.shot');
    if (shot) {
      lbImg.src = shot.getAttribute('data-full');
      lbImg.alt = shot.getAttribute('data-alt') || '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      return;
    }
    if (!lb.hidden && (e.target === lb || e.target.classList.contains('lb-close'))) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close(); });
})();
