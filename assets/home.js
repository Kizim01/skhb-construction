// Home page: project filter and enquiry form
(function () {
  var chips = document.querySelectorAll('.chip[data-filter]');
  var tiles = document.querySelectorAll('.work-grid .tile');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { var on = c === chip; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      tiles.forEach(function (t) {
        var show = f === 'all' || t.dataset.kind === f;
        t.classList.toggle('hide', !show);
        t.classList.toggle('tile-flat', f !== 'all');
      });
    });
  });

  var form = document.querySelector('.contact-form');
  if (form && window.fetch && window.FormData) {
    var status = form.querySelector('.form-status');
    var btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = '';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('bad');
          form.reset(); status.textContent = 'Thanks, your message is on its way. We\'ll be in touch.';
        })
        .catch(function () {
          status.textContent = 'Sorry, that didn\'t send. Please call 07791 112982 or message us on WhatsApp.';
        })
        .finally(function () { btn.disabled = false; btn.textContent = 'Send enquiry'; });
    });
  }
})();

// Motion
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Split the hero headline into words
  var h = document.querySelector('[data-split]');
  if (h && !reduce) {
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + w + '</span></span>';
    }).join(' ');
    h.classList.add('split');
  }

  // Count the stats up when they come into view
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = null;
        function tick(t) {
          if (!t0) t0 = t;
          var p = Math.min(1, (t - t0) / 1400), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased) + suf;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(function (el) { io.observe(el); });
  }

  // Pointer light on glass cards
  document.querySelectorAll('.svc, .step, .stat, .compare-us').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Scroll-driven pieces: hero parallax and the model > scan > built sequence
  var hero = document.querySelector('.home-hero-img');
  var seq = document.querySelector('.seq');
  var steps = seq ? seq.querySelectorAll('.seq-steps li') : [];
  var cap = seq ? seq.querySelector('.seq-cap') : null;
  var ticking = false;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function update() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    if (hero && y > 0 && y < vh * 1.2) {
      hero.style.transform = 'translate3d(0,' + (y * 0.22) + 'px,0) scale(' + (1 + y / vh * 0.08) + ')';
      hero.style.animation = 'none';
    }
    if (seq) {
      var r = seq.getBoundingClientRect();
      var p = clamp(-r.top / (r.height - vh));
      var p2 = clamp((p - 0.70) / 0.11), p3 = clamp((p - 0.85) / 0.11);
      seq.style.setProperty('--p2', p2);
      seq.style.setProperty('--p3', p3);
      var moving = (p2 > 0 && p2 < 1) ? p2 : (p3 > 0 && p3 < 1) ? p3 : -1;
      seq.style.setProperty('--line', moving < 0 ? 0 : moving);
      seq.style.setProperty('--line-o', moving < 0 ? 0 : 1);
      var active = p3 > 0.5 ? 3 : p >= 0.5 ? 2 : p >= 0.1 ? 1 : 0;
      steps.forEach(function (s, i) { s.classList.toggle('on', i === active); });
      if (cap && cap.getAttribute('data-i') !== String(active)) {
        cap.setAttribute('data-i', active);
        cap.textContent = steps[active].querySelector('span').textContent;
      }
      if (window.SKHBScan) window.SKHBScan.set(p, r.top < vh && r.bottom > 0, p3 > 0.5 ? 'Final build' : p2 > 0.5 ? 'Real project: 3D model over the LiDAR scan' : null);
    }
  }
  if (!reduce) {
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();

// Projects strip: arrows and gentle auto-scroll that pauses when touched
(function () {
  var strip = document.querySelector('.work-grid');
  if (!strip) return;
  function step(dir) {
    var tile = strip.querySelector('.tile:not(.hide)');
    if (!tile) return;
    var w = tile.getBoundingClientRect().width + parseFloat(getComputedStyle(strip).columnGap || 16);
    var max = strip.scrollWidth - strip.clientWidth;
    if (dir > 0 && strip.scrollLeft >= max - 8) strip.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && strip.scrollLeft <= 8) strip.scrollTo({ left: max, behavior: 'smooth' });
    else strip.scrollBy({ left: dir * w, behavior: 'smooth' });
  }
  var pausedUntil = 0;
  function pause(ms) { pausedUntil = Date.now() + (ms || 7000); }
  document.querySelectorAll('.arrow[data-dir]').forEach(function (b) {
    b.addEventListener('click', function () { pause(); step(+b.dataset.dir); });
  });
  ['pointerdown', 'touchstart', 'wheel', 'keydown', 'focusin'].forEach(function (ev) {
    strip.addEventListener(ev, function () { pause(); }, { passive: true });
  });
  strip.addEventListener('mouseenter', function () { pause(600000); });
  strip.addEventListener('mouseleave', function () { pause(1500); });
  document.querySelectorAll('.chip[data-filter]').forEach(function (c) {
    c.addEventListener('click', function () { pause(); strip.scrollTo({ left: 0, behavior: 'smooth' }); });
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var visible = false;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.35 }).observe(strip);
  setInterval(function () { if (visible && !document.hidden && Date.now() > pausedUntil) step(1); }, 3200);
})();
