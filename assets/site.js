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
