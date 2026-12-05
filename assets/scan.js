// Home page LiDAR sequence: site > LiDAR scan > 3D model > final build.
// The scan dots and model lines are taken from the real scan and model images,
// so the animation lines up exactly with the real model slide that follows.
// Plays through on its own while on screen; the step buttons jump to any step.
(function () {
  var seq = document.querySelector('.seq');
  var cv = seq && seq.querySelector('.seq-canvas');
  if (!cv || !cv.getContext) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hud = seq.querySelector('.seq-hud'), cap = seq.querySelector('.seq-cap');
  var btns = [].slice.call(seq.querySelectorAll('.seq-steps button'));
  var ctx = cv.getContext('2d');
  var IW = 1280, IH = 630, POSX = 0.7;
  var START = [0, 1.8, 6.6, 14], END = 19, STILL = [1.7, 5.9, 10.2, 18];
  var W = 0, H = 0, dpr = 1, k = 1, ox = 0, oy = 0;
  var T = 0, last = 0, visible = false, running = false, lastHud = '', active = -1;
  var FOOT = [575, 505], HEAD = [575, 392];
  var pts = [], drawn = 0, layer = document.createElement('canvas'), lctx = layer.getContext('2d');
  var pulse = { t0: 0, pt: null }, ready = false, whole = false;
  var imgs = {};
  seq.classList.add('seq-live');

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { return v * v * (3 - 2 * v); }
  function sx(x) { return ox + x * k; }
  function sy(y) { return oy + y * k; }

  function load(name, cb) {
    var im = new Image();
    im.onload = function () { imgs[name] = im; cb(); };
    im.src = 'images/seq-' + name + '.webp';
  }

  // Pick dots from the real scan image: mostly scanned surfaces, some floor
  function sample() {
    var c = document.createElement('canvas'); c.width = IW; c.height = IH;
    var x = c.getContext('2d'); x.drawImage(imgs.scan, 0, 0, IW, IH);
    var d;
    try { d = x.getImageData(0, 0, IW, IH).data; } catch (e) { whole = true; return; }
    var total = window.innerWidth < 700 ? 13000 : 30000, tries = 0;
    var want = [total * 0.78, total * 0.22], got = [0, 0];
    pts = [];
    while ((got[0] < want[0] || got[1] < want[1]) && tries++ < total * 60) {
      var px = (Math.random() * IW) | 0, py = (Math.random() * IH) | 0, i = (py * IW + px) * 4, a = d[i + 3];
      if (a < 60) continue;
      var kind = a > 200 ? 0 : 1;
      if (got[kind] >= want[kind]) continue;
      got[kind]++;
      var az = Math.atan2(py - HEAD[1], px - HEAD[0]) - Math.PI;
      az = ((az % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      var boost = kind ? 1 : Math.min(3.2, Math.max(1.3, 185 / Math.max(d[i], d[i + 1], d[i + 2], 1)));
      pts.push({ x: px, y: py, az: az / (2 * Math.PI), d: Math.sqrt(Math.pow(px - HEAD[0], 2) + Math.pow(py - HEAD[1], 2)) / 72,
        c: 'rgb(' + Math.min(255, d[i] * boost | 0) + ',' + Math.min(255, d[i + 1] * boost | 0) + ',' + Math.min(255, d[i + 2] * boost | 0) + ')' });
    }
    pts.sort(function (p, q) { return p.az - q.az; });
  }

  function size() {
    var r = cv.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = layer.width = Math.round(W * dpr); cv.height = layer.height = Math.round(H * dpr);
    // Same framing as the photos: object-fit cover, object-position 70% 50%
    k = Math.max(W / IW, H / IH);
    ox = (W - IW * k) * POSX; oy = (H - IH * k) * 0.5;
    drawn = 0;
  }
  function setHud(t) { if (hud && t !== lastHud) { lastHud = t; hud.textContent = t; } }

  // Dots only ever get added during a sweep, so keep them on their own layer
  function addDots(scan) {
    if (scan <= 0) { if (drawn) { lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.clearRect(0, 0, layer.width, layer.height); drawn = 0; } return; }
    var ps = Math.max(1.4, k * 2);
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    while (drawn < pts.length && pts[drawn].az <= scan) { var p = pts[drawn++]; lctx.fillStyle = p.c; lctx.fillRect(sx(p.x), sy(p.y), ps, ps); }
  }

  function draw(now) {
    var t = now / 1000;
    var scan = clamp((T - START[1]) / 4), model = ease(clamp((T - START[2]) / 2.8));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W, H) * 0.75);
    g.addColorStop(0, '#151b25'); g.addColorStop(1, '#07080b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!ready) return;

    // The site as it stands: a faint view of the real building and its outline
    var ghost = 1 - ease(clamp(scan * 1.5));
    if (ghost > 0) {
      ctx.globalAlpha = 0.2 * ghost; ctx.drawImage(imgs.scan, ox, oy, IW * k, IH * k);
      ctx.globalAlpha = 0.6 * ghost; ctx.drawImage(imgs.site, ox, oy, IW * k, IH * k);
      ctx.globalAlpha = 1;
    }

    // Point cloud in the real scan colours
    if (drawn > pts.length || (drawn && pts[drawn - 1].az > scan)) { lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.clearRect(0, 0, layer.width, layer.height); drawn = 0; }
    addDots(scan);
    ctx.globalAlpha = 1 - 0.45 * model;
    if (whole && scan > 0) {
      // Pixels can't be read here, so sweep the real scan image in instead of dots
      ctx.save(); ctx.beginPath(); ctx.moveTo(sx(HEAD[0]), sy(HEAD[1]));
      ctx.arc(sx(HEAD[0]), sy(HEAD[1]), (W + H) * 2, Math.PI, Math.PI + scan * 2 * Math.PI); ctx.closePath(); ctx.clip();
      ctx.drawImage(imgs.scan, ox, oy, IW * k, IH * k); ctx.restore();
    }
    ctx.drawImage(layer, 0, 0, W, H);
    ctx.globalAlpha = 1;

    // The 3D model, drawn in from the floor up over the scan
    if (model > 0) {
      var cut = IH * (1 - model);
      ctx.drawImage(imgs.model, 0, cut, IW, IH - cut, ox, oy + cut * k, IW * k, (IH - cut) * k);
      if (model < 1) {
        ctx.fillStyle = 'rgba(108,180,255,0.9)'; ctx.shadowColor = '#3b9eff'; ctx.shadowBlur = 18;
        ctx.fillRect(0, oy + cut * k - 1, W, 2); ctx.shadowBlur = 0;
      }
    }

    // Scanner on its tripod, the laser fan and one timed pulse
    var scA = 1 - ease(clamp((T - (START[1] + 4.1)) / 0.5));
    if (scA > 0) {
      var hx = sx(HEAD[0]), hy = sy(HEAD[1]), on = scan > 0 && scan < 1;
      ctx.globalAlpha = scA;
      if (on && drawn > 1) {
        var lo = Math.max(0, drawn - Math.max(40, pts.length * 0.03 | 0)), n = drawn - lo;
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(108,180,255,0.3)'; ctx.beginPath();
        for (var m = 0; m < 18; m++) { var wp = pts[lo + (Math.random() * n | 0)]; ctx.moveTo(hx, hy); ctx.lineTo(sx(wp.x), sy(wp.y)); }
        ctx.stroke();
        ctx.fillStyle = '#fff';
        for (var z = lo; z < drawn; z += 2) ctx.fillRect(sx(pts[z].x) - 0.5, sy(pts[z].y) - 0.5, 2.6, 2.6);
        if (!pulse.pt || t - pulse.t0 > 1.1 || t < pulse.t0) {
          var best = null;
          for (var c2 = 0; c2 < 12; c2++) { var cand = pts[lo + (Math.random() * n | 0)]; if (!best || cand.d > best.d) best = cand; }
          pulse = { t0: t, pt: best };
        }
        var u = (t - pulse.t0) / 1.1, ex = sx(pulse.pt.x), ey = sy(pulse.pt.y);
        var f2 = u < 0.4 ? u / 0.4 : u < 0.8 ? 1 - (u - 0.4) / 0.4 : 0;
        ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(ex, ey); ctx.stroke();
        if (u < 0.8) {
          ctx.shadowColor = '#6cb4ff'; ctx.shadowBlur = 16; ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(hx + (ex - hx) * f2, hy + (ey - hy) * f2, 3.4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
        }
        if (u > 0.36) { ctx.strokeStyle = 'rgba(255,255,255,' + Math.max(0, 1 - (u - 0.36) * 2.2) + ')'; ctx.beginPath(); ctx.arc(ex, ey, 4 + (u - 0.36) * 26, 0, 7); ctx.stroke(); }
        setHud('Pulse out and back in ' + (pulse.pt.d * 2 / 0.2998).toFixed(1) + ' ns = ' + pulse.pt.d.toFixed(3) + ' m');
      }
      var fx = sx(FOOT[0]), fy = sy(FOOT[1]), sp = 26 * k;
      ctx.strokeStyle = 'rgba(240,244,250,0.95)'; ctx.lineWidth = Math.max(1.4, 2.2 * k); ctx.beginPath();
      ctx.moveTo(hx, hy + 6 * k); ctx.lineTo(fx - sp, fy + 4 * k); ctx.moveTo(hx, hy + 6 * k); ctx.lineTo(fx + sp, fy + 2 * k); ctx.moveTo(hx, hy + 6 * k); ctx.lineTo(fx + 4 * k, fy - 14 * k);
      ctx.stroke();
      var hw = Math.max(9, 20 * k), hh = hw * 1.25;
      ctx.fillStyle = '#eef1f6'; ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(hx - hw / 2, hy - hh * 0.7, hw, hh, hw * 0.25); else ctx.rect(hx - hw / 2, hy - hh * 0.7, hw, hh);
      ctx.fill();
      var ang = Math.PI + scan * 2 * Math.PI;
      ctx.fillStyle = on ? '#3b9eff' : '#5c6675'; ctx.shadowColor = '#3b9eff'; ctx.shadowBlur = on ? 14 : 0;
      ctx.beginPath(); ctx.arc(hx + Math.cos(ang) * hw * 0.26, hy - hh * 0.25, hw * 0.2, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }

    if (scan <= 0) setHud('Existing site, scanner set up');
    else if (model > 0) setHud('3D model drawn inside the scan');
    else if (scan >= 1) setHud('Point cloud: a 3D copy of the site');
  }

  // One frame of the whole sequence at time T: canvas, photo wipes, buttons, caption
  function render(now) {
    var p2 = ease(clamp((T - 10.4) / 1.2)), p3 = ease(clamp((T - START[3]) / 1.2));
    seq.style.setProperty('--p2', p2);
    seq.style.setProperty('--p3', p3);
    var moving = (p2 > 0 && p2 < 1) ? p2 : (p3 > 0 && p3 < 1) ? p3 : -1;
    seq.style.setProperty('--line', moving < 0 ? 0 : moving);
    seq.style.setProperty('--line-o', moving < 0 ? 0 : 1);
    seq.style.setProperty('--io', reduce ? 1 : 1 - clamp((T - (END - 0.6)) / 0.6));
    var a = T >= START[3] ? 3 : T >= START[2] ? 2 : T >= START[1] ? 1 : 0;
    var end = a < 3 ? START[a + 1] : END;
    btns.forEach(function (b, i) {
      b.classList.toggle('on', i === a);
      b.setAttribute('aria-pressed', i === a ? 'true' : 'false');
      b.style.setProperty('--f', i === a && !reduce ? clamp((T - START[a]) / (end - START[a])) : 0);
    });
    if (a !== active) { active = a; if (cap) cap.textContent = btns[a].parentNode.querySelector('span').textContent; }
    if (p3 < 1) draw(now);
    if (p3 > 0.5) setHud('Final build'); else if (p2 > 0.5) setHud('Real project: 3D model over the LiDAR scan');
  }

  function loop(now) {
    if (!visible) { running = false; return; }
    if (ready) T += Math.min(0.1, (now - last) / 1000);
    last = now;
    if (T >= END) T = 0;
    render(now);
    requestAnimationFrame(loop);
  }
  function play() { if (!running && visible && !reduce) { running = true; last = performance.now(); requestAnimationFrame(loop); } }

  size();
  T = reduce ? STILL[3] : 0;
  render(0);
  var left = 3;
  function loaded() { if (--left) return; sample(); ready = true; if (!W) size(); render(performance.now()); }
  load('scan', loaded); load('model', loaded); load('site', loaded);
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () {
      T = reduce ? STILL[i] : START[i];
      pulse.pt = null;
      if (!W) size();
      render(performance.now());
      play();
    });
  });
  window.addEventListener('resize', function () { size(); if (!running) render(performance.now()); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) { if (!W) { size(); render(performance.now()); } play(); }
    }, { threshold: 0.35 }).observe(seq.querySelector('.seq-stage'));
  } else { visible = true; play(); }
})();
