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

  // Scroll-driven pieces: hero parallax
  var hero = document.querySelector('.home-hero-img');
  var ticking = false;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function update() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    if (hero && y > 0 && y < vh * 1.2) {
      hero.style.transform = 'translate3d(0,' + (y * 0.22) + 'px,0) scale(' + (1 + y / vh * 0.08) + ')';
      hero.style.animation = 'none';
    }
  }
  if (!reduce) {
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();

// Projects strip: continuous glide on a GPU transform, seamless loop, drag or swipe to move
(function () {
  var strip = document.querySelector('.work-grid');
  if (!strip) return;
  var track = document.createElement('div');
  track.className = 'work-track';
  var originals = Array.prototype.slice.call(strip.querySelectorAll('.tile'));
  originals.forEach(function (t) { track.appendChild(t); });
  strip.appendChild(track);
  strip.classList.add('is-marquee');
  strip.removeAttribute('tabindex');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BASE = 34;            // glide speed, px per second
  var x = 0, setW = 0, vel = 0, glide = 0, target = null;
  var dragging = false, moved = 0, lastX = 0, lastT = 0, startX = 0, startY = 0, locked = false;
  var hover = false, visible = true, pausedUntil = 0, last = 0;

  function build() {
    track.querySelectorAll('.tile[data-clone]').forEach(function (c) { c.remove(); });
    var shown = originals.filter(function (t) { return !t.classList.contains('hide'); });
    if (!shown.length) { setW = 0; return; }
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    var w = 0;
    shown.forEach(function (t) { w += t.getBoundingClientRect().width + gap; });
    setW = w;
    var copies = Math.ceil(strip.clientWidth / w) + 1;
    for (var i = 0; i < copies; i++) {
      shown.forEach(function (t) {
        var c = t.cloneNode(true);
        c.setAttribute('data-clone', '');
        c.setAttribute('aria-hidden', 'true');
        c.tabIndex = -1;
        var img = c.querySelector('img');
        if (img) img.removeAttribute('loading');
        track.appendChild(c);
      });
    }
    x = ((x % setW) + setW) % setW;
    draw();
  }
  function draw() {
    track.style.transform = 'translate3d(' + (-x).toFixed(2) + 'px,0,0)';
  }
  function wrap() { if (setW) x = ((x % setW) + setW) % setW; }
  function pause(ms) { pausedUntil = performance.now() + (ms || 2500); }

  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (setW && !dragging) {
      if (target !== null) {
        var d = target - x;
        var k = 1 - Math.exp(-dt * 7);
        x += d * k;
        if (Math.abs(d) < 0.4) { x = target; target = null; }
      } else if (Math.abs(vel) > 4) {
        x += vel * dt;
        vel *= Math.exp(-dt * 3.2);
        glide = 0;
      } else {
        var want = (!reduce && visible && !hover && !document.hidden && now > pausedUntil) ? BASE : 0;
        glide += (want - glide) * (1 - Math.exp(-dt * 3));
        x += glide * dt;
      }
      if (target === null) wrap();
      draw();
    }
    requestAnimationFrame(frame);
  }

  function step(dir) {
    var tile = track.querySelector('.tile:not(.hide)');
    if (!tile || !setW) return;
    var w = tile.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
    var from = target !== null ? target : x;
    if (dir < 0 && from - w < 0) { x += setW; from += setW; }
    target = Math.round((from + dir * w) / w) * w;
    vel = 0; glide = 0; pause(4000);
  }
  document.querySelectorAll('.arrow[data-dir]').forEach(function (b) {
    b.addEventListener('click', function () { step(+b.dataset.dir); });
  });

  // Drag or swipe. Vertical page scrolling stays native (touch-action: pan-y).
  strip.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true; locked = false; moved = 0; vel = 0; target = null;
    startX = lastX = e.clientX; startY = e.clientY; lastT = performance.now();
  });
  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - lastX, now = performance.now();
    if (!locked) {
      if (Math.abs(e.clientX - startX) < 6) return;
      if (Math.abs(e.clientY - startY) > Math.abs(e.clientX - startX)) { dragging = false; return; }
      locked = true;
      strip.classList.add('dragging');
      try { strip.setPointerCapture(e.pointerId); } catch (err) {}
    }
    moved += Math.abs(dx);
    x -= dx; wrap(); draw();
    var dt = Math.max(1, now - lastT) / 1000;
    vel = vel * 0.6 + (-dx / dt) * 0.4;
    lastX = e.clientX; lastT = now;
  }, { passive: true });
  function end() {
    if (!dragging) return;
    dragging = false;
    strip.classList.remove('dragging');
    if (performance.now() - lastT > 120) vel = 0;
    vel = Math.max(-2600, Math.min(2600, vel));
    pause(2500);
  }
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  strip.addEventListener('click', function (e) {
    if (moved > 8) { e.preventDefault(); e.stopPropagation(); }
    moved = 0;
  }, true);
  strip.addEventListener('dragstart', function (e) { e.preventDefault(); });

  strip.addEventListener('mouseenter', function () { hover = true; });
  strip.addEventListener('mouseleave', function () { hover = false; });
  strip.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); x += e.deltaX; wrap(); draw(); pause(); }
  }, { passive: false });
  // Keyboard: bring a focused project into view and hold still
  strip.addEventListener('focusin', function (e) {
    var t = e.target.closest && e.target.closest('.tile');
    if (!t || t.hasAttribute('data-clone')) return;
    strip.scrollLeft = 0;
    target = null; vel = 0; glide = 0;
    x = Math.max(0, t.offsetLeft - 16); draw();
    pause(600000);
  });
  strip.addEventListener('focusout', function () { pause(1500); });
  strip.addEventListener('scroll', function () { strip.scrollLeft = 0; });

  document.querySelectorAll('.chip[data-filter]').forEach(function (c) {
    c.addEventListener('click', function () { x = 0; target = null; vel = 0; build(); pause(1500); });
  });
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.1 }).observe(strip);
  }
  build();
  window.addEventListener('load', build);
  requestAnimationFrame(function (t) { last = t; requestAnimationFrame(frame); });
})();
