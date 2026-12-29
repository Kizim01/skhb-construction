// Technology page: section bar, swipeable picture rows, full-screen viewer
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

  // Past the opening, the section bar takes the menu's place. A clear scroll up brings
  // the menu back above it; small wobbles and jumps made from the bar itself do not.
  var nav = $('.site-nav'), local = $('.local'), links = $$('.local a');
  var secs = links.map(function (a) { return $(a.getAttribute('href')); });
  var last = window.scrollY, turn = last, up = false, jumping = false, timer, queued = false;
  function update() {
    queued = false;
    var y = window.scrollY, menu = nav.classList.contains('open');
    if ((y - last) * (last - turn) < 0) turn = last; // changed direction
    last = y;
    if (jumping || y > turn + 8) up = false; else if (y < turn - 60) up = true;
    var past = local.getBoundingClientRect().top < 72;
    nav.classList.toggle('away', past && !up && !menu);
    local.classList.toggle('low', past && up && !menu);
    var on = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) on = i; });
    links.forEach(function (a, i) { if (i === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll', function () {
    if (jumping) { clearTimeout(timer); timer = setTimeout(land, 160); }
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  function land() { jumping = false; turn = last = window.scrollY; }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      jumping = true; clearTimeout(timer); timer = setTimeout(land, 400);
      if (i) secs[i].scrollIntoView({ behavior: calm }); else window.scrollTo({ top: 0, behavior: calm });
      try { history.replaceState(null, '', a.getAttribute('href')); } catch (err) {}
    });
  });
  update();

  // Full-screen viewer. A <dialog>, so Escape and Android's back gesture close it.
  var v = $('.viewer'), vt = $('.v-track'), caps = [], at = 0, from = null;
  function show(i) {
    at = i;
    $('.v-count').textContent = (i + 1) + ' of ' + caps.length;
    $('.v-cap').textContent = caps[i];
    $('.v-prev').disabled = i === 0; $('.v-next').disabled = i === caps.length - 1;
  }
  function go(i, how) {
    if (!caps[i]) return;
    vt.scrollTo({ left: i * vt.clientWidth, behavior: how || calm });
  }
  function open(model) {
    v.classList.toggle('model', model);
    v.showModal();
    document.documentElement.style.overflow = 'hidden';
  }
  function openPictures(rail, i) {
    var shots = $$('.shot', rail);
    from = rail;
    caps = shots.map(function (s) { return $$('figcaption *', s.parentNode).map(function (n) { return n.textContent.replace(/\.$/, ''); }).join('. '); });
    vt.replaceChildren.apply(vt, shots.map(function (s) {
      var img = new Image(), small = $('img', s);
      img.loading = 'lazy'; img.alt = small.alt; img.sizes = '100vw'; img.srcset = small.srcset; img.src = small.getAttribute('src');
      return img;
    }));
    open(false); show(i); go(i, 'instant');
  }
  // The model opens inside this page. Nothing loads from Sketchfab until it is asked for, and the
  // sandbox leaves out popups and navigation, so its logo and links cannot take the visitor away.
  function openModel(a) {
    var f = document.createElement('iframe');
    f.src = 'https://sketchfab.com/models/' + a.dataset.model + '/embed?autostart=1&ui_infos=0&ui_watermark_link=0&ui_help=0&ui_settings=0&ui_vr=0&dnt=1';
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    f.title = a.dataset.title;
    f.allow = 'autoplay; fullscreen';
    f.allowFullscreen = true;
    from = null; caps = [];
    vt.replaceChildren(f);
    $('.v-count').textContent = ''; $('.v-cap').textContent = 'Large models take a few seconds to load. Drag to turn, pinch or scroll to zoom.';
    open(true);
  }
  vt.addEventListener('scroll', function () {
    var i = Math.round(vt.scrollLeft / vt.clientWidth);
    if (i !== at && caps[i]) show(i);
  }, { passive: true });
  window.addEventListener('resize', function () { if (v.open && caps.length) go(at, 'instant'); });
  $('.v-prev').addEventListener('click', function () { go(at - 1); });
  $('.v-next').addEventListener('click', function () { go(at + 1); });
  $('.v-close').addEventListener('click', function () { v.close(); });
  v.addEventListener('keydown', function (e) {
    var d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d && caps.length) { e.preventDefault(); go(at + d); }
  });
  v.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    vt.replaceChildren();
    if (!from) return;
    // Leave the row on the picture that was open
    var li = $$('li', from)[at], t = $('.track', from);
    t.scrollTo({ left: li.offsetLeft - t.firstElementChild.offsetLeft, behavior: 'instant' });
    $('.shot', li).focus({ preventScroll: true });
  });

  // Picture rows
  $$('.rail').forEach(function (rail) {
    var t = $('.track', rail), prev = $('.prev', rail), next = $('.next', rail);
    function ends() {
      prev.disabled = t.scrollLeft < 8;
      next.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8;
    }
    prev.addEventListener('click', function () { t.scrollBy({ left: -t.clientWidth * 0.9, behavior: calm }); });
    next.addEventListener('click', function () { t.scrollBy({ left: t.clientWidth * 0.9, behavior: calm }); });
    t.addEventListener('scroll', ends, { passive: true });
    window.addEventListener('resize', ends);
    ends();
    $('.all', rail).addEventListener('click', function () { openPictures(rail, 0); });
    $$('.shot', rail).forEach(function (s, i) { s.addEventListener('click', function () { openPictures(rail, i); }); });
  });
  $$('.go').forEach(function (b) { b.addEventListener('click', function () { openModel(b); }); });
})();
