// SKHB Construction — shared behaviour: nav, menu, scroll reveal, lightbox
(function () {
  // Reading progress line
  var bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var setBar = function () {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty('--scroll', max > 0 ? Math.min(1, window.scrollY / max) : 0);
  };
  setBar();
  window.addEventListener('scroll', setBar, { passive: true });

  var nav = document.querySelector('.site-nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    var btn = nav.querySelector('.menu-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('.links a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
      });
      // A tap anywhere else, or Escape, closes the menu
      var shut = function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
      document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target)) shut(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { shut(); btn.focus(); } });
    }
  }

  // Reveal on scroll: tag common blocks, then fade them in as they enter the viewport
  var selectors = [
    '.section-header', '.content-wrap > *', '.content-grid > *', '.project-card', '.blog-card', '.service-card',
    '.project-link', '.process-step', '.benefit-card', '.gallery-section', '.cta-section', '.cta-box',
    '.intro-content > *', '.gallery-grid', '.article-body > *', '[data-reveal]'
  ];
  var els = document.querySelectorAll(selectors.join(','));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: no flash
      el.classList.add('reveal');
      io.observe(el);
    });
  }


  // Before/after sliders: <figure class="ba"> with a range input over two stacked photos
  document.querySelectorAll('.ba-frame').forEach(function (frame) {
    var range = frame.querySelector('.ba-range');
    var tagB = frame.querySelector('.ba-tag.before');
    var tagA = frame.querySelector('.ba-tag.after');
    var set = function (v) {
      frame.style.setProperty('--pos', v + '%');
      if (tagB) tagB.style.opacity = v < 18 ? 0 : 1;
      if (tagA) tagA.style.opacity = v > 82 ? 0 : 1;
    };
    range.addEventListener('input', function () { set(range.value); });
    set(range.value);
    // Drag anywhere on the photo (mouse, pen or finger); the range input keeps keyboard control
    var dragging = false;
    var fromX = function (e) {
      var r = frame.getBoundingClientRect();
      var v = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
      range.value = v; set(v);
    };
    frame.addEventListener('pointerdown', function (e) {
      dragging = true; frame.setPointerCapture(e.pointerId); fromX(e);
    });
    frame.addEventListener('pointermove', function (e) { if (dragging) fromX(e); });
    ['pointerup', 'pointercancel'].forEach(function (t) { frame.addEventListener(t, function () { dragging = false; }); });
    // A gentle nudge the first time it scrolls into view, so people know it moves
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var touched = false;
      frame.addEventListener('pointerdown', function () { touched = true; });
      range.addEventListener('keydown', function () { touched = true; });
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          seen.disconnect();
          var start = null, dur = 1600;
          var step = function (t) {
            if (touched) return;
            if (start === null) start = t;
            var k = Math.min(1, (t - start) / dur);
            var v = 50 + Math.sin(k * Math.PI * 2) * 18 * (1 - k);
            range.value = v; set(v);
            if (k < 1) requestAnimationFrame(step);
          };
          setTimeout(function () { requestAnimationFrame(step); }, 300);
        });
      }, { threshold: 0.6 });
      seen.observe(frame);
    }
  });

  // Lightbox (used by galleries via onclick="openLightbox(this.src)")
  if (!window.openLightbox) {
    window.openLightbox = function (src) {
      var lb = document.getElementById('lightbox');
      if (!lb) return;
      document.getElementById('lightboxImg').src = src;
      lb.classList.add('active');
      document.body.style.overflow = 'hidden';
    };
    window.closeLightbox = function () {
      var lb = document.getElementById('lightbox');
      if (!lb) return;
      lb.classList.remove('active');
      document.body.style.overflow = '';
    };
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && window.closeLightbox) window.closeLightbox();
  });
})();
