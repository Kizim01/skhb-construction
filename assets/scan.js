// Home page LiDAR sequence: site > LiDAR scan > 3D model > final build.
// Clean outline drawing traced over the real model image, so it shares its camera and
// lines up with the real model slide that follows. Scan dots are sampled from the real scan.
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
  var START = [0, 1.8, 6.6, 14], OUT = 18, END = 19.2, STILL = [1.7, 5.9, 10.2, 17.5];
  var W = 0, H = 0, dpr = 1, k = 1, ox = 0, oy = 0;
  var T = 0, last = 0, visible = false, running = false, lastHud = '', active = -1;
  var FOOT = [575, 505], HEAD = [575, 392];
  var pts = [], drawn = 0, layer = document.createElement('canvas'), lctx = layer.getContext('2d');
  var pulse = { t0: 0, pt: null }, ready = false, whole = false;
  var imgs = {};
  seq.classList.add('seq-live');

  // Existing site, traced from the real scan: floor edge, brick pier, arch and parasol
  var SHELL = [
    [[-70, 630], [57, 420], [478, 381], [545, 394], [1050, 378], [1147, 464], [1135, 492], [735, 590], [690, 640]],
    [[437, 0], [447, 40], [462, 398]], [[528, 396], [524, 232], [517, 180], [522, 118], [540, 78], [571, 40], [700, 44], [898, 53], [1007, 64], [1070, 85], [1105, 103]],
    [[1105, 103], [1062, 105], [918, 99], [878, 100], [856, 110], [836, 140], [822, 170], [813, 195], [805, 236]],
    [[1015, 105], [1018, 372]], [[1039, 105], [1044, 374]],
    [[247, 68], [226, 300], [240, 336], [290, 322], [300, 292], [247, 68]], [[262, 330], [264, 392]]
  ];
  // The design, traced from the real model. Each block: floor outline, top outline, fill
  var ORANGE = 'rgba(222,140,84,0.62)', WHITE = 'rgba(255,255,255,0.13)';
  var BLOCKS = [
    [[[-45, 630], [82, 424], [57, 420], [-70, 630]], [[-45, 480], [78, 378], [55, 374], [-70, 490]], ORANGE],
    [[[82, 424], [478, 386], [472, 381], [57, 420]], [[78, 378], [476, 347], [470, 342], [55, 374]], ORANGE],
    [[[450, 690], [690, 628], [742, 652], [520, 710]], [[450, 640], [690, 583], [742, 607], [520, 660]], ORANGE],
    [[[520, 388], [540, 397], [543, 394], [523, 385]], [[520, 208], [540, 214], [543, 211], [523, 206]], WHITE],
    [[[607, 410], [850, 392], [853, 384], [610, 402]], [[607, 334], [852, 322], [849, 314], [610, 326]], WHITE, 'flute'],
    [[[600, 281], [886, 268], [884, 249], [594, 260]], [[593, 249], [886, 241], [884, 222], [587, 228]], WHITE, 'flute'],
    [[[763, 460], [869, 446], [874, 426], [745, 438]], [[752, 400], [888, 389], [881, 368], [731, 376]], WHITE],
    [[[884, 338], [977, 367], [1028, 362], [935, 333]], [[892, 175], [987, 204], [1033, 199], [940, 172]], WHITE, 'arch'],
    [[[913, 418], [992, 452], [1053, 444], [975, 410]], [[909, 358], [992, 383], [1058, 376], [975, 352]], WHITE]
  ];
  var POSTS = [[639, 333, 279], [709, 329, 279], [775, 324, 277], [838, 318, 272]];
  // Tables and stools: x, y on the floor, radius x, radius y, height
  var ROUNDS = [[195, 444, 23, 7, 24], [350, 413, 20, 6, 20], [466, 413, 20, 6, 20], [326, 462, 23, 8, 25], [190, 479, 26, 8, 27], [180, 525, 28, 10, 30],
    [516, 508, 25, 10, 28], [536, 541, 27, 11, 30], [395, 574, 30, 12, 33], [295, 596, 33, 13, 36],
    [710, 438, 11, 4, 14], [728, 455, 11, 4, 14], [783, 472, 12, 5, 15], [833, 466, 12, 5, 15], [875, 455, 11, 4, 14], [897, 438, 11, 4, 14]];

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

  function path(p) { ctx.moveTo(sx(p[0][0]), sy(p[0][1])); for (var i = 1; i < p.length; i++) ctx.lineTo(sx(p[i][0]), sy(p[i][1])); }
  function lerp(a, b, g) { return [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g]; }

  function draw(now, tt) {
    var t = now / 1000, T = tt;
    var scan = clamp((T - START[1]) / 4), model = clamp((T - START[2]) / 3.2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W, H) * 0.75);
    g.addColorStop(0, '#151b25'); g.addColorStop(1, '#07080b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Site outline: clear for "site", faint once the scan takes over
    ctx.lineWidth = 1.2; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(214,226,244,' + (0.7 - 0.45 * ease(clamp(scan * 3))) + ')';
    ctx.beginPath(); SHELL.forEach(path); ctx.stroke();

    // Point cloud in the real scan colours
    if (drawn > pts.length || (drawn && pts[drawn - 1].az > scan)) { lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.clearRect(0, 0, layer.width, layer.height); drawn = 0; }
    addDots(scan);
    ctx.globalAlpha = 1 - 0.55 * ease(clamp(model * 2));
    if (whole && scan > 0) {
      // Pixels can't be read here, so sweep the real scan image in instead of dots
      ctx.save(); ctx.beginPath(); ctx.moveTo(sx(HEAD[0]), sy(HEAD[1]));
      ctx.arc(sx(HEAD[0]), sy(HEAD[1]), (W + H) * 2, Math.PI, Math.PI + scan * 2 * Math.PI); ctx.closePath(); ctx.clip();
      ctx.drawImage(imgs.scan, ox, oy, IW * k, IH * k); ctx.restore();
    }
    ctx.drawImage(layer, 0, 0, W, H);
    ctx.globalAlpha = 1;

    // The design rises from the floor as the scan line passes, left to right
    if (model > 0) {
      var lineX = (sweepX(model) - ox) / k;
      var grow = function (x) { return ease(clamp((lineX - Math.max(x, -ox / k)) / 150)); };
      ctx.lineWidth = 1.3;
      BLOCKS.forEach(function (b) {
        var gk = grow(Math.min(b[0][0][0], b[0][3][0]));
        if (gk <= 0) return;
        var lo = b[0], hi = b[0].map(function (q, i) { return lerp(q, b[1][i], gk); });
        ctx.fillStyle = b[2]; ctx.strokeStyle = 'rgba(255,255,255,' + (0.95 * gk) + ')';
        [[3, 2], [2, 1], [0, 3], [0, 1]].forEach(function (e) { ctx.beginPath(); path([lo[e[0]], lo[e[1]], hi[e[1]], hi[e[0]]]); ctx.closePath(); ctx.fill(); ctx.stroke(); });
        ctx.beginPath(); path(hi); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.strokeStyle = 'rgba(255,255,255,' + (0.38 * gk) + ')';
        if (b[3] === 'flute') for (var f = 0.04; f < 1; f += 0.04) path([lerp(lo[0], lo[1], f), lerp(hi[0], hi[1], f)]);
        if (b[3] === 'arch') for (var sh = 0.14; sh < 1; sh += 0.17) path([lerp(lo[0], hi[0], sh), lerp(lo[1], hi[1], sh)]);
        ctx.stroke();
        if (b[3] === 'arch') {
          ctx.strokeStyle = 'rgba(255,255,255,' + (0.95 * gk) + ')';
          [[0, 1], [3, 2]].forEach(function (e, n) {
            var A = hi[e[0]], B = hi[e[1]], cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2, hx2 = (B[0] - A[0]) / 2, hy2 = (B[1] - A[1]) / 2;
            ctx.beginPath();
            for (var i = 0; i <= 20; i++) { var th = Math.PI * i / 20, X = cx - Math.cos(th) * hx2 + Math.sin(th) * 5 * gk, Y = cy - Math.cos(th) * hy2 - Math.sin(th) * 68 * gk; if (i) ctx.lineTo(sx(X), sy(Y)); else ctx.moveTo(sx(X), sy(Y)); }
            if (!n) { ctx.fillStyle = WHITE; ctx.fill(); }
            ctx.stroke();
          });
        }
      });
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath();
      POSTS.forEach(function (p) { var gk = grow(p[0]); if (gk > 0) path([[p[0], p[1]], [p[0], p[1] + (p[2] - p[1]) * gk]]); });
      ctx.stroke();
      ROUNDS.forEach(function (r) {
        var gk = grow(r[0] - r[2]);
        if (gk <= 0) return;
        var X = sx(r[0]), Y = sy(r[1]), top = sy(r[1] - r[4] * gk);
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.9 * gk) + ')'; ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X, top); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(X, top, r[2] * k, r[3] * k, 0, 0, 7); ctx.fill(); ctx.stroke();
      });
    }

    // Scanner on its tripod, the laser fan and one timed pulse
    var scA = T < START[1] + 4.1 ? 1 : 1 - ease(clamp((T - (START[1] + 4.1)) / 0.5));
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

  // Scan-line position on the stage for a sweep going 0 > 1, left to right
  function sweepX(q) { return (-0.04 + q * 1.12) * W; }

  // One frame of the whole sequence at time T: canvas, photo wipes, scan line, buttons, caption
  function render(now) {
    var p2 = clamp((T - 10.4) / 1.2), p3 = clamp((T - START[3]) / 1.2), out = reduce ? 0 : clamp((T - OUT) / 1.2);
    var model = clamp((T - START[2]) / 3.2);
    if (p3 >= 1) p2 = 0;
    seq.style.setProperty('--p2', p2);
    seq.style.setProperty('--p3', p3);
    seq.style.setProperty('--out', out);
    var q = out > 0 ? out : (p3 > 0 && p3 < 1) ? p3 : (p2 > 0 && p2 < 1) ? p2 : (model > 0 && model < 1) ? model : -1;
    seq.style.setProperty('--line', q < 0 || !W ? '0px' : sweepX(q) + 'px');
    seq.style.setProperty('--line-o', q < 0 || q >= 1 || reduce ? 0 : 1);
    var a = T >= START[3] ? 3 : T >= START[2] ? 2 : T >= START[1] ? 1 : 0;
    var end = a < 3 ? START[a + 1] : END;
    btns.forEach(function (b, i) {
      b.classList.toggle('on', i === a);
      b.setAttribute('aria-pressed', i === a ? 'true' : 'false');
      b.style.setProperty('--f', i === a && !reduce ? clamp((T - START[a]) / (end - START[a])) : 0);
    });
    if (a !== active) { active = a; if (cap) cap.textContent = btns[a].parentNode.querySelector('span').textContent; }
    if (p3 < 1 || out > 0) draw(now, out > 0 ? 0 : T);
    if (out > 0.5) setHud('Existing site, scanner set up'); else if (p3 > 0.5) setHud('Final build'); else if (p2 > 0.5) setHud('Real project: 3D model over the LiDAR scan');
  }

  function loop(now) {
    if (!visible) { running = false; return; }
    T += Math.min(0.1, (now - last) / 1000);
    last = now;
    if (T >= END) T = 0;
    render(now);
    requestAnimationFrame(loop);
  }
  function play() { if (!running && visible && !reduce) { running = true; last = performance.now(); requestAnimationFrame(loop); } }

  size();
  T = reduce ? STILL[3] : 0;
  render(0);
  load('scan', function () { sample(); if (!W) size(); if (!running) render(performance.now()); });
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
