// Home page LiDAR sequence: site > scan > point cloud > 3D model, drawn on a canvas and driven by scroll
(function () {
  var cv = document.querySelector('.seq-canvas');
  if (!cv || !cv.getContext || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hud = document.querySelector('.seq-hud');
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, S = 1, dpr = 1;
  var RX = 10, RZ = 7, RH = 3.2, PLAT = 7.5, PH = 0.25;
  var SC = { x: 4.2, y: 1.5, z: 3.9 };
  var A0 = Math.PI * 0.75;
  var pts = [], p = 0, visible = false, running = false, label = null, lastHud = '';
  var pulse = { t0: 0, pt: null };

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { return v * v * (3 - 2 * v); }

  // Existing shell: floor, raised platform, three walls and two columns
  var cols = [{ x0: 7.15, x1: 7.5, z0: 2.2, z1: 2.55 }, { x0: 7.15, x1: 7.5, z0: 4.6, z1: 4.95 }];
  function build() {
    pts = [];
    var dens = window.innerWidth < 700 ? 20 : 38;
    function add(x, y, z) {
      var az = Math.atan2(z - SC.z, x - SC.x) - A0;
      az = ((az % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      pts.push({ x: x, y: y, z: z, az: az / (2 * Math.PI), d: Math.sqrt(Math.pow(x - SC.x, 2) + Math.pow(y - SC.y, 2) + Math.pow(z - SC.z, 2)) });
    }
    function rect(n, f) { for (var i = 0; i < n * dens; i++) f(); }
    rect(PLAT * RZ, function () { var x = rnd(0, PLAT), z = rnd(0, RZ); if (!(x > 7.15 && ((z > 2.2 && z < 2.55) || (z > 4.6 && z < 4.95)))) add(x, 0, z); });
    rect((RX - PLAT) * RZ, function () { add(rnd(PLAT, RX), PH, rnd(0, RZ)); });
    rect(PH * RZ * 2, function () { add(PLAT, rnd(0, PH), rnd(0, RZ)); });
    rect(RX * RH, function () { var x = rnd(0, RX); add(x, rnd(x > PLAT ? PH : 0, RH), 0); });
    rect(RZ * RH, function () { add(0, rnd(0, RH), rnd(0, RZ)); });
    rect(RZ * RH, function () { add(RX, rnd(PH, RH), rnd(0, RZ)); });
    cols.forEach(function (c) {
      rect(0.35 * RH * 2, function () { add(rnd(c.x0, c.x1), rnd(0, RH), Math.random() < 0.5 ? c.z0 : c.z1); });
      rect(0.35 * RH * 2, function () { add(Math.random() < 0.5 ? c.x0 : c.x1, rnd(0, RH), rnd(c.z0, c.z1)); });
    });
  }

  // What we design into the scan: bar, back bar, stools, tables, banquette
  var boxes = [
    [1.2, 6.0, 0, 2.6, 0.02, 0.4], [1.2, 6.0, 0, 1.1, 1.5, 2.2],
    [9.35, 9.98, PH, 1.15, 0.8, 6.2],
    [8.3, 8.95, PH, 1.0, 1.2, 1.9], [8.3, 8.95, PH, 1.0, 3.15, 3.85], [8.3, 8.95, PH, 1.0, 5.1, 5.8],
    [1.7, 2.6, 0, 0.75, 4.9, 5.8], [4.6, 5.5, 0, 0.75, 5.2, 6.1]
  ];
  [1.7, 2.7, 3.7, 4.7, 5.6].forEach(function (x) { boxes.push([x - 0.16, x + 0.16, 0, 0.75, 2.5, 2.82]); });

  var cph = 1, sph = 0, el = 0.56, ce = Math.cos(el), se = Math.sin(el);
  function P(x, y, z) {
    var dx = x - RX / 2, dz = z - RZ / 2;
    var xr = dx * cph - dz * sph, zr = dx * sph + dz * cph;
    return [W / 2 + xr * S, H * 0.68 + (zr * se - y * ce) * S];
  }
  function line(a, b) { var A = P(a[0], a[1], a[2]), B = P(b[0], b[1], b[2]); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); }
  function boxPath(b, top) {
    var y1 = b[2] + (b[3] - b[2]) * top;
    var c = [[b[0], b[4]], [b[1], b[4]], [b[1], b[5]], [b[0], b[5]]];
    var lo = c.map(function (q) { return P(q[0], b[2], q[1]); }), hi = c.map(function (q) { return P(q[0], y1, q[1]); });
    return { lo: lo, hi: hi };
  }
  function poly(a) { ctx.beginPath(); ctx.moveTo(a[0][0], a[0][1]); for (var i = 1; i < a.length; i++) ctx.lineTo(a[i][0], a[i][1]); ctx.closePath(); }

  function size() {
    var r = cv.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    S = Math.min(W / 12.6, H / 7.0);
  }

  function setHud(t) { if (hud && t !== lastHud) { lastHud = t; hud.textContent = t; } }

  function draw(now) {
    var t = now / 1000;
    var scan = clamp((p - 0.1) / 0.36), model = clamp((p - 0.5) / 0.17);
    var ph = -0.62 + p * 0.5 + Math.sin(t * 0.25) * 0.05;
    cph = Math.cos(ph); sph = Math.sin(ph);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W, H) * 0.75);
    g.addColorStop(0, '#141a24'); g.addColorStop(1, '#07080b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Shell outline: bright for "site", faint once the scan takes over
    var shell = 0.6 - 0.42 * ease(clamp(scan * 3));
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(210,225,245,' + shell + ')';
    ctx.beginPath();
    line([0, 0, 0], [PLAT, 0, 0]); line([0, 0, 0], [0, 0, RZ]); line([0, 0, RZ], [PLAT, 0, RZ]);
    line([PLAT, 0, 0], [PLAT, 0, RZ]); line([PLAT, PH, 0], [PLAT, PH, RZ]); line([PLAT, PH, 0], [RX, PH, 0]); line([RX, PH, 0], [RX, PH, RZ]); line([PLAT, PH, RZ], [RX, PH, RZ]);
    line([PLAT, 0, 0], [PLAT, PH, 0]); line([PLAT, 0, RZ], [PLAT, PH, RZ]);
    line([0, 0, 0], [0, RH, 0]); line([RX, PH, 0], [RX, RH, 0]); line([0, 0, RZ], [0, RH, RZ]); line([RX, PH, RZ], [RX, RH, RZ]);
    line([0, RH, 0], [RX, RH, 0]); line([0, RH, 0], [0, RH, RZ]); line([RX, RH, 0], [RX, RH, RZ]);
    cols.forEach(function (c) {
      [[c.x0, c.z0], [c.x1, c.z0], [c.x1, c.z1], [c.x0, c.z1]].forEach(function (q) { line([q[0], 0, q[1]], [q[0], RH, q[1]]); });
    });
    ctx.stroke();

    // Point cloud, coloured by height like a real scan
    var win = [], cloudA = 1 - 0.45 * ease(model), ps = Math.max(1.2, S / 30);
    var bands = ['rgba(59,130,255,', 'rgba(64,190,255,', 'rgba(120,230,235,', 'rgba(215,240,255,'];
    if (scan > 0) {
      for (var b = 0; b < 4; b++) {
        ctx.fillStyle = bands[b] + (0.85 * cloudA) + ')';
        for (var i = 0; i < pts.length; i++) {
          var q = pts[i];
          if (q.az > scan || Math.min(3, (q.y / RH * 4) | 0) !== b) continue;
          var s = P(q.x, q.y, q.z);
          ctx.fillRect(s[0], s[1], ps, ps);
          if (b === 0 && scan < 1 && scan - q.az < 0.035) win.push(q);
        }
      }
      if (scan < 1) for (var k = 0; k < pts.length; k++) { var w = pts[k]; if (w.y > RH / 4 && w.az <= scan && scan - w.az < 0.035) win.push(w); }
    }

    // New design modelled inside the scan
    if (model > 0) {
      boxes.forEach(function (b, i) {
        var gk = ease(clamp((model - i / boxes.length * 0.6) / 0.4));
        if (gk <= 0) return;
        var f = boxPath(b, gk);
        ctx.fillStyle = 'rgba(59,158,255,0.10)'; ctx.strokeStyle = 'rgba(255,255,255,' + (0.9 * gk) + ')'; ctx.lineWidth = 1.2;
        for (var e = 0; e < 4; e++) { var n = (e + 1) % 4; poly([f.lo[e], f.lo[n], f.hi[n], f.hi[e]]); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; poly(f.hi); ctx.fill(); ctx.stroke();
      });
    }

    // Scanner on its tripod, the laser fan and one timed pulse
    var scA = 1 - ease(clamp((p - 0.46) / 0.05));
    if (scA > 0) {
      var head = P(SC.x, SC.y, SC.z), ang = A0 + scan * 2 * Math.PI;
      ctx.globalAlpha = scA;
      if (scan > 0 && scan < 1) {
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(108,180,255,0.28)'; ctx.beginPath();
        for (var m = 0; m < 16 && win.length; m++) { var wp = win[(Math.random() * win.length) | 0], e2 = P(wp.x, wp.y, wp.z); ctx.moveTo(head[0], head[1]); ctx.lineTo(e2[0], e2[1]); }
        ctx.stroke();
        ctx.fillStyle = '#fff';
        for (var z = 0; z < win.length; z += 3) { var sp = P(win[z].x, win[z].y, win[z].z); ctx.fillRect(sp[0] - 0.5, sp[1] - 0.5, ps + 1, ps + 1); }
        if ((!pulse.pt || t - pulse.t0 > 1.7) && win.length) {
          var best = null;
          for (var c2 = 0; c2 < 12; c2++) { var cand = win[(Math.random() * win.length) | 0]; if (!best || cand.d > best.d) best = cand; }
          pulse = { t0: t, pt: best };
        }
        if (pulse.pt) {
          var u = (t - pulse.t0) / 1.7, hit = P(pulse.pt.x, pulse.pt.y, pulse.pt.z);
          var f2 = u < 0.4 ? u / 0.4 : u < 0.8 ? 1 - (u - 0.4) / 0.4 : 0;
          ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(head[0], head[1]); ctx.lineTo(hit[0], hit[1]); ctx.stroke();
          if (u < 0.8) {
            var px = head[0] + (hit[0] - head[0]) * f2, py = head[1] + (hit[1] - head[1]) * f2;
            ctx.shadowColor = '#6cb4ff'; ctx.shadowBlur = 16; ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(px, py, 3.4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
          }
          if (u > 0.36) { ctx.strokeStyle = 'rgba(255,255,255,' + Math.max(0, 1 - (u - 0.36) * 2.2) + ')'; ctx.beginPath(); ctx.arc(hit[0], hit[1], 4 + (u - 0.36) * 26, 0, 7); ctx.stroke(); }
          setHud('Pulse out and back in ' + (pulse.pt.d * 2 / 0.2998).toFixed(1) + ' ns = ' + pulse.pt.d.toFixed(3) + ' m');
        }
      }
      ctx.strokeStyle = 'rgba(235,240,248,0.9)'; ctx.lineWidth = 1.6; ctx.beginPath();
      for (var l = 0; l < 3; l++) { var la = l * 2.094 + 0.5; line([SC.x, SC.y - 0.12, SC.z], [SC.x + Math.cos(la) * 0.5, 0, SC.z + Math.sin(la) * 0.5]); }
      ctx.stroke();
      var hw = Math.max(7, S * 0.2), hh = hw * 1.25;
      ctx.fillStyle = '#e9edf3'; ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(head[0] - hw / 2, head[1] - hh * 0.75, hw, hh, hw * 0.25); else ctx.rect(head[0] - hw / 2, head[1] - hh * 0.75, hw, hh);
      ctx.fill();
      var lx = Math.cos(ang) * cph - Math.sin(ang) * sph;
      ctx.fillStyle = scan > 0 && scan < 1 ? '#3b9eff' : '#5c6675'; ctx.shadowColor = '#3b9eff'; ctx.shadowBlur = scan > 0 && scan < 1 ? 14 : 0;
      ctx.beginPath(); ctx.arc(head[0] + lx * hw * 0.28, head[1] - hh * 0.3, hw * 0.2, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }

    if (label) setHud(label);
    else if (scan <= 0) setHud('Existing site, scanner set up');
    else if (model > 0) setHud('3D model drawn inside the scan');
    else if (scan >= 1) setHud('Point cloud: a millimetre-accurate 3D copy of the site');
  }

  function loop(now) {
    if (!visible || p > 0.83) { running = false; return; }
    draw(now);
    requestAnimationFrame(loop);
  }
  function start() { if (!running && visible && p <= 0.83) { running = true; requestAnimationFrame(loop); } }

  build(); size();
  window.addEventListener('resize', function () { size(); if (!running) draw(performance.now()); });
  window.SKHBScan = {
    set: function (np, vis, lab) {
      p = np; visible = vis; label = lab;
      if (!W) size();
      if (lab) setHud(lab);
      start();
    }
  };
})();
