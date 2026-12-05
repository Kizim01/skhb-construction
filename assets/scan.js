// LiDAR sequence (home and Design & Technology): site > LiDAR scan > 3D model > final build.
// A drawn 3D site with a spinning scanner, timed pulses and a point cloud that builds up.
// Plays through on its own while on screen; the step buttons jump to any step.
(function () {
  var seq = document.querySelector('.seq');
  var cv = seq && seq.querySelector('.seq-canvas');
  if (!cv || !cv.getContext) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hud = seq.querySelector('.seq-hud'), cap = seq.querySelector('.seq-cap');
  var btns = [].slice.call(seq.querySelectorAll('.seq-steps button'));
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, S = 1, dpr = 1;
  var START = [0, 1.8, 6.6, 14], OUT = 18, END = 19.2, STILL = [1.7, 5.9, 10.2, 17.5];
  var T = 0, last = 0, visible = false, running = false, lastHud = '', active = -1;
  var SC = { x: 6.0, y: 1.5, z: 4.9 }, A0 = Math.PI * 0.6;
  var pts = [], pulse = { t0: 0, pt: null };
  seq.classList.add('seq-live');

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { return v * v * (3 - 2 * v); }

  // The existing site, after the real one: a terrace with a low wall, and a bar area under a brick arch
  var VX0 = 6.5, VX1 = 12, VZ = 4.2, SPR = 2.5, RISE = 1.6, VC = (VX0 + VX1) / 2, VA = (VX1 - VX0) / 2;
  function archY(x) { var u = (x - VC) / VA; return SPR + RISE * Math.sqrt(Math.max(0, 1 - u * u)); }
  function build() {
    pts = [];
    var dens = window.innerWidth < 700 ? 15 : 26;
    function add(x, y, z, c) {
      var az = Math.atan2(z - SC.z, x - SC.x) - A0;
      az = ((az % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      pts.push({ x: x, y: y, z: z, c: c, az: az / (2 * Math.PI), d: Math.sqrt(Math.pow(x - SC.x, 2) + Math.pow(y - SC.y, 2) + Math.pow(z - SC.z, 2)) });
    }
    function area(n, f) { for (var i = 0; i < n * dens; i++) f(); }
    area(6.5 * 5.5, function () { add(rnd(0, 6.5), 0, rnd(2.5, 8), 0); });
    area(5.5 * 6.5, function () { add(rnd(VX0, VX1), 0, rnd(0, 6.5), 0); });
    area(5.5 * 1.1, function () { add(0, rnd(0, 1.1), rnd(2.5, 8), 1); });
    area(5.4 * 1.1, function () { add(rnd(0, 5.4), rnd(0, 1.1), 2.5, 1); });
    area(VZ * SPR, function () { add(VX1, rnd(0, SPR), rnd(0, VZ), 1); });
    area(1.3 * SPR, function () { add(VX0, rnd(0, SPR), rnd(0, 1.3), 1); });
    area(5.5 * 3.6, function () { var x = rnd(VX0, VX1), y = rnd(0, SPR + RISE); if (y < archY(x)) add(x, y, 0, 1); });
    area(8.6 * VZ * 1.25, function () { var th = rnd(0, Math.PI); add(VC - VA * Math.cos(th), SPR + RISE * Math.sin(th), rnd(0, VZ), 2); });
    area(0.7 * 4.6, function () { add(rnd(5.8, VX0), rnd(0, 4.6), 0.9, 2); });
    area(0.9 * 4.6, function () { add(5.8, rnd(0, 4.6), rnd(0, 0.9), 2); });
    pts.sort(function (a, b) { return a.c - b.c; });
  }

  // The design drawn into the scan, after the real model: banquettes, bar and gantry, island, arched shelving
  var ORANGE = 'rgba(222,140,84,0.6)', WHITE = 'rgba(255,255,255,0.13)';
  var boxes = [
    [0.05, 0.65, 0, 0.95, 2.6, 8, ORANGE], [0.65, 5.3, 0, 0.95, 2.55, 3.15, ORANGE], [3.9, 6.4, 0, 0.95, 7.4, 8, ORANGE],
    [6.55, 6.7, 0, 2.25, 1.3, 2.3, WHITE],
    [7.0, 9.9, 0, 1.1, 1.45, 2.15, WHITE, 1], [7.0, 9.9, 2.15, 2.6, 1.3, 2.3, WHITE, 1],
    [8.7, 10.5, 0, 0.95, 3.1, 3.95, WHITE],
    [10.2, 11.4, 0, 2.75, 0.08, 0.55, WHITE, 2],
    [11.3, 11.95, 0, 0.95, 0.6, 3.0, WHITE]
  ];
  var rounds = [[1.9, 4.3, 0.42], [3.7, 4.5, 0.42], [1.8, 6.3, 0.42], [3.6, 6.5, 0.42], [5.3, 5.5, 0.42],
    [7.4, 2.5, 0.17], [8.1, 2.5, 0.17], [8.8, 4.3, 0.17], [9.6, 4.3, 0.17], [10.4, 4.3, 0.17], [8.4, 3.5, 0.17]];

  var OX = 0, OY = 0, CAM = 20, PH0 = 0.14, cph = 1, sph = 0, el = 0.5, ce = Math.cos(el), se = Math.sin(el);
  function P(x, y, z) {
    var dx = x - 6.2, dz = z - 4.0;
    var xr = dx * cph - dz * sph, zr = dx * sph + dz * cph;
    var f = CAM / (CAM - (zr * ce + y * se));
    return [OX + xr * f * S, OY + (zr * se - y * ce) * f * S];
  }
  function line(a, b) { var A = P(a[0], a[1], a[2]), B = P(b[0], b[1], b[2]); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); }
  function poly(a) { ctx.beginPath(); ctx.moveTo(a[0][0], a[0][1]); for (var i = 1; i < a.length; i++) ctx.lineTo(a[i][0], a[i][1]); ctx.closePath(); }
  function arc(z, x0, x1, y0, rise, k) {
    var c = (x0 + x1) / 2, a = (x1 - x0) / 2;
    for (var i = 0; i <= 20; i++) { var th = Math.PI * i / 20, q = P(c - a * Math.cos(th), y0 + rise * Math.sin(th) * k, z); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
  }
  function ring(x, y, z, r) { for (var i = 0; i <= 18; i++) { var th = 2 * Math.PI * i / 18, q = P(x + r * Math.cos(th), y, z + r * Math.sin(th)); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } }

  function size() {
    var r = cv.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    // Fit the whole site into the stage at the middle camera angle
    S = 1; OX = 0; OY = 0; cph = Math.cos(PH0); sph = Math.sin(PH0);
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    [[0, 0, 2.5], [0, 0, 8], [VX0, 0, 8], [VX1, 0, 6.5], [VX1, 0, 0], [VX0, 0, 0], [0, 1.1, 2.5], [VX0, SPR, 0], [VX1, SPR, 0], [VC, SPR + RISE, 0], [VC + 1.5, SPR + RISE * 0.85, 0], [VC, SPR + RISE, VZ], [5.8, 4.6, 0]].forEach(function (k) {
      var q = P(k[0], k[1], k[2]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]);
    });
    var top = W < 500 ? 40 : 24;
    S = Math.min((W - 28) / (x1 - x0), (H - top - 16) / (y1 - y0));
    OX = W / 2 - (x0 + x1) / 2 * S; OY = top + (H - top - 16) / 2 - (y0 + y1) / 2 * S;
  }
  function setHud(t) { if (hud && t !== lastHud) { lastHud = t; hud.textContent = t; } }

  function draw(now, tt) {
    var t = now / 1000, T = tt;
    var scan = clamp((T - START[1]) / 4), model = clamp((T - START[2]) / 3.2);
    var ph = PH0 - 0.05 + T / END * 0.1;
    cph = Math.cos(ph); sph = Math.sin(ph);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W, H) * 0.75);
    g.addColorStop(0, '#151b25'); g.addColorStop(1, '#07080b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Site outline: clear for "site", faint once the scan takes over
    var shell = 0.62 - 0.44 * ease(clamp(scan * 3));
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(214,226,244,' + shell + ')';
    ctx.beginPath();
    line([0, 0, 2.5], [0, 0, 8]); line([0, 0, 8], [VX0, 0, 8]); line([VX0, 0, 8], [VX0, 0, 6.5]); line([VX0, 0, 6.5], [VX1, 0, 6.5]); line([VX1, 0, 6.5], [VX1, 0, 0]);
    line([VX1, 0, 0], [VX0, 0, 0]); line([VX0, 0, 0], [VX0, 0, 2.5]); line([VX0, 0, 2.5], [0, 0, 2.5]);
    line([0, 1.1, 2.5], [0, 1.1, 8]); line([0, 1.1, 2.5], [5.4, 1.1, 2.5]); line([0, 0, 2.5], [0, 1.1, 2.5]); line([0, 0, 8], [0, 1.1, 8]); line([5.4, 0, 2.5], [5.4, 1.1, 2.5]);
    line([VX0, 0, 0], [VX0, SPR, 0]); line([VX1, 0, 0], [VX1, SPR, 0]); line([VX1, 0, VZ], [VX1, SPR, VZ]); line([VX0, 0, 1.3], [VX0, SPR, 1.3]);
    line([VX0, SPR, 0], [VX0, SPR, VZ]); line([VX1, SPR, 0], [VX1, SPR, VZ]); line([VC, SPR + RISE, 0], [VC, SPR + RISE, VZ]);
    line([5.8, 0, 0.9], [5.8, 4.6, 0.9]); line([VX0, SPR, 0.9], [VX0, 4.6, 0.9]); line([5.8, 4.6, 0.9], [VX0, 4.6, 0.9]); line([5.8, 4.6, 0.9], [5.8, 4.6, 0]); line([5.8, 0, 0.9], [VX0, 0, 0.9]);
    arc(0, VX0, VX1, SPR, RISE, 1); arc(VZ, VX0, VX1, SPR, RISE, 1); arc(VZ / 2, VX0, VX1, SPR, RISE, 1);
    ctx.stroke();

    // Point cloud in the colours the scanner sees: floor, walls, brick arch
    var win = [], cloudA = 1 - 0.5 * ease(model), ps = Math.max(1.2, S / 26);
    var cols = ['rgba(104,160,236,', 'rgba(203,196,188,', 'rgba(224,128,78,'];
    if (scan > 0) {
      var cur = -1;
      for (var i = 0; i < pts.length; i++) {
        var q = pts[i];
        if (q.az > scan) continue;
        if (q.c !== cur) { cur = q.c; ctx.fillStyle = cols[cur] + (0.9 * cloudA) + ')'; }
        var s = P(q.x, q.y, q.z);
        ctx.fillRect(s[0], s[1], ps, ps);
        if (scan < 1 && scan - q.az < 0.035) win.push(q);
      }
    }

    // The new design drawn inside the scan
    if (model > 0) {
      ctx.lineWidth = 1.2;
      var lineX = sweepX(model);
      var grow = function (x, z) { return ease(clamp((lineX - Math.max(0, P(x, 0, z)[0])) / (W * 0.13))); };
      boxes.forEach(function (b, i) {
        var gk = grow(b[0], b[5]);
        if (gk <= 0) return;
        var y1 = b[2] + (b[3] - b[2]) * gk;
        var c = [[b[0], b[4]], [b[1], b[4]], [b[1], b[5]], [b[0], b[5]]];
        var lo = c.map(function (k) { return P(k[0], b[2], k[1]); }), hi = c.map(function (k) { return P(k[0], y1, k[1]); });
        ctx.fillStyle = b[6]; ctx.strokeStyle = 'rgba(255,255,255,' + (0.92 * gk) + ')';
        for (var e = 0; e < 4; e++) { var n = (e + 1) % 4; poly([lo[e], lo[n], hi[n], hi[e]]); ctx.fill(); ctx.stroke(); }
        poly(hi); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.strokeStyle = 'rgba(255,255,255,' + (0.4 * gk) + ')';
        if (b[7] === 1) for (var x = b[0] + 0.2; x < b[1]; x += 0.2) line([x, b[2], b[5]], [x, y1, b[5]]);
        if (b[7] === 2) {
          for (var sy = 0.5; sy < y1; sy += 0.45) line([b[0], sy, b[5]], [b[1], sy, b[5]]);
          ctx.stroke(); ctx.beginPath(); ctx.strokeStyle = 'rgba(255,255,255,' + (0.92 * gk) + ')';
          arc(b[5], b[0], b[1], y1, 0.6, gk); arc(b[4], b[0], b[1], y1, 0.6, gk);
        }
        ctx.stroke();
      });
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      rounds.forEach(function (r) {
        var rk = grow(r[0] - r[2], r[1]);
        if (rk <= 0) return;
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.85 * rk) + ')';
        ctx.beginPath(); ring(r[0], 0.75 * rk, r[1], r[2]); ctx.fill(); ctx.stroke(); ctx.beginPath(); line([r[0], 0, r[1]], [r[0], 0.75 * rk, r[1]]); ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath();
      [7.3, 8.2, 9.1, 9.8].forEach(function (x) { var pk = grow(x, 1.5); if (pk > 0) line([x, 1.1, 1.5], [x, 1.1 + 1.05 * pk, 1.5]); }); ctx.stroke();
    }

    // Scanner on its tripod, the laser fan and one timed pulse
    var scA = T < START[1] + 4.1 ? 1 : 1 - ease(clamp((T - (START[1] + 4.1)) / 0.5));
    if (scA > 0) {
      var head = P(SC.x, SC.y, SC.z), ang = A0 + scan * 2 * Math.PI, on = scan > 0 && scan < 1;
      ctx.globalAlpha = scA;
      if (on && win.length) {
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(108,180,255,0.3)'; ctx.beginPath();
        for (var m = 0; m < 16; m++) { var wp = win[(Math.random() * win.length) | 0], e2 = P(wp.x, wp.y, wp.z); ctx.moveTo(head[0], head[1]); ctx.lineTo(e2[0], e2[1]); }
        ctx.stroke();
        ctx.fillStyle = '#fff';
        for (var z = 0; z < win.length; z += 3) { var sp = P(win[z].x, win[z].y, win[z].z); ctx.fillRect(sp[0] - 0.5, sp[1] - 0.5, ps + 1, ps + 1); }
        if (!pulse.pt || t - pulse.t0 > 1.1 || t < pulse.t0) {
          var best = null;
          for (var c2 = 0; c2 < 12; c2++) { var cand = win[(Math.random() * win.length) | 0]; if (!best || cand.d > best.d) best = cand; }
          pulse = { t0: t, pt: best };
        }
        var u = (t - pulse.t0) / 1.1, hit = P(pulse.pt.x, pulse.pt.y, pulse.pt.z);
        var f2 = u < 0.4 ? u / 0.4 : u < 0.8 ? 1 - (u - 0.4) / 0.4 : 0;
        ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(head[0], head[1]); ctx.lineTo(hit[0], hit[1]); ctx.stroke();
        if (u < 0.8) {
          ctx.shadowColor = '#6cb4ff'; ctx.shadowBlur = 16; ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(head[0] + (hit[0] - head[0]) * f2, head[1] + (hit[1] - head[1]) * f2, 3.4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
        }
        if (u > 0.36) { ctx.strokeStyle = 'rgba(255,255,255,' + Math.max(0, 1 - (u - 0.36) * 2.2) + ')'; ctx.beginPath(); ctx.arc(hit[0], hit[1], 4 + (u - 0.36) * 26, 0, 7); ctx.stroke(); }
        setHud('Pulse out and back in ' + (pulse.pt.d * 2 / 0.2998).toFixed(1) + ' ns = ' + pulse.pt.d.toFixed(3) + ' m');
      }
      ctx.strokeStyle = 'rgba(235,240,248,0.92)'; ctx.lineWidth = 1.6; ctx.beginPath();
      for (var l = 0; l < 3; l++) { var la = l * 2.094 + 0.5; line([SC.x, SC.y - 0.12, SC.z], [SC.x + Math.cos(la) * 0.5, 0, SC.z + Math.sin(la) * 0.5]); }
      ctx.stroke();
      var hw = Math.max(7, S * 0.26), hh = hw * 1.25;
      ctx.fillStyle = '#e9edf3'; ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(head[0] - hw / 2, head[1] - hh * 0.75, hw, hh, hw * 0.25); else ctx.rect(head[0] - hw / 2, head[1] - hh * 0.75, hw, hh);
      ctx.fill();
      var lx = Math.cos(ang) * cph - Math.sin(ang) * sph;
      ctx.fillStyle = on ? '#3b9eff' : '#5c6675'; ctx.shadowColor = '#3b9eff'; ctx.shadowBlur = on ? 14 : 0;
      ctx.beginPath(); ctx.arc(head[0] + lx * hw * 0.28, head[1] - hh * 0.3, hw * 0.2, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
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
    T += Math.min(0.1, (now - last) / 1000); last = now;
    if (T >= END) T = 0;
    render(now);
    requestAnimationFrame(loop);
  }
  function play() { if (!running && visible && !reduce) { running = true; last = performance.now(); requestAnimationFrame(loop); } }

  build(); size();
  T = reduce ? STILL[3] : 0;
  render(0);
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
