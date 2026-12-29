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

  // Full-screen viewer. Opening it adds a step to the browser history, so the phone's back
  // button or gesture closes it and leaves the visitor where they were on the page.
  var v = $('.viewer'), vt = $('.v-track'), caps = [], at = 0, from = null, opener = null, back = null;
  function refocus() { if (back && !v.open) back.focus({ preventScroll: true }); }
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
    opener = document.activeElement;
    v.classList.toggle('model', model);
    v.showModal();
    try { history.pushState({ viewer: true }, ''); } catch (err) {}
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
  // 3D models open in our own viewer (assets/model-viewer.js), loaded only when asked for
  var unmount = null, turnNo = 0;
  function openModel(b) {
    var box = document.createElement('div'), bar = document.createElement('div'), cap = $('.v-cap'), mine = ++turnNo;
    box.className = 'v-model'; bar.className = 'v-load'; bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', 'Loading 3D model');
    var small = $('img', b.parentNode);
    box.style.backgroundImage = 'url("' + (small.currentSrc || small.src) + '")';
    box.append(bar);
    from = null; caps = [];
    vt.replaceChildren(box);
    $('.v-count').textContent = ''; cap.textContent = 'Loading the 3D model';
    function failed() { if (mine === turnNo) { bar.remove(); cap.textContent = 'This 3D model could not load. Please close it and try again.'; } }
    open(true);
    import('./model-viewer.js').then(function (m) {
      if (mine !== turnNo || !v.open) return;
      unmount = m.mount(box, {
        src: b.dataset.model,
        view: b.dataset.view ? b.dataset.view.split(',').map(Number) : undefined,
        onProgress: function (p) { if (p !== null) { bar.style.setProperty('--p', p); bar.setAttribute('aria-valuenow', Math.round(p * 100)); cap.textContent = 'Loading the 3D model, ' + Math.round(p * 100) + '%'; } },
        onReady: function () { bar.remove(); box.classList.add('ready'); $('canvas', box).setAttribute('aria-label', b.dataset.title); cap.textContent = 'Drag to turn, pinch or scroll to zoom'; },
        onError: failed
      });
    }).catch(failed);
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
  window.addEventListener('popstate', function () {
    if (v.open) v.close();
    setTimeout(refocus, 0); // the browser drops focus when it steps back
  });
  // Pictures also close with a downward swipe
  var sx = 0, sy = 0, pull = 0;
  function settle() { vt.style.transform = ''; vt.style.opacity = ''; }
  vt.addEventListener('touchstart', function (e) {
    pull = 0; sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  vt.addEventListener('touchmove', function (e) {
    var zoomed = window.visualViewport && window.visualViewport.scale > 1.01;
    if (!caps.length || zoomed || e.touches.length > 1) { pull = 0; settle(); return; }
    var dy = e.touches[0].clientY - sy, dx = Math.abs(e.touches[0].clientX - sx);
    if (!pull && (dy < 12 || dx > dy)) return;
    pull = Math.max(1, dy);
    vt.style.transform = 'translateY(' + pull + 'px)'; vt.style.opacity = Math.max(0.3, 1 - pull / 500);
  }, { passive: true });
  vt.addEventListener('touchend', function () { if (pull > 90) v.close(); else settle(); pull = 0; });
  vt.addEventListener('touchcancel', function () { pull = 0; settle(); });
  v.addEventListener('close', function () {
    if (history.state && history.state.viewer) history.back(); // closed without the back button
    settle(); turnNo++;
    if (unmount) { unmount(); unmount = null; }
    document.documentElement.style.overflow = '';
    vt.replaceChildren();
    back = opener; refocus();
    if (!from) return;
    // Leave the row on the picture that was open
    var li = $$('li', from)[at], t = $('.track', from);
    t.scrollTo({ left: li.offsetLeft - t.firstElementChild.offsetLeft, behavior: 'instant' });
    back = $('.shot', li); refocus();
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
  $$('button.go').forEach(function (b) { b.addEventListener('click', function () { openModel(b); }); });
})();
