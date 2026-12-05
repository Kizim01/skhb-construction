// LiDAR sequence (home and Design & Technology): site > LiDAR scan > 3D model > final build.
// A drawn 3D site with a spinning scanner, timed pulses and a point cloud that builds up.
// The camera and the positions of the arch, bar and furniture are taken from the real model
// image, so the drawing sits at the same angle as the real model slide that follows.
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
  var W = 0, H = 0, S = 1, dpr = 1, k = 1, ox = 0, oy = 0;
  var START = [0, 1.8, 6.6, 14], OUT = 18, END = 19.2, STILL = [1.7, 5.9, 10.2, 17.5];
  var T = 0, last = 0, visible = false, running = false, lastHud = '', active = -1;
  var G = {"cam":[79.908,548.8379,453.818,-0.0176,200.0],"floor":[[-1.44,9.38],[0.03,2.8],[5.35,1.62],[6.19,2.06],[12.59,1.65],[13.67,4.46],[13.47,5.35],[8.41,8.33],[7.82,9.85]],"blocks":[{"q":[[-1.14,9.39],[0.35,2.93],[0.03,2.8],[-1.44,9.38]],"y0":0,"y1":0.65,"f":"O","t":0},{"q":[[0.35,2.93],[5.34,1.78],[5.27,1.62],[0.03,2.8]],"y0":0,"y1":0.62,"f":"O","t":0},{"q":[[4.88,11.31],[7.83,9.49],[8.44,10.23],[5.71,11.92]],"y0":0,"y1":0.66,"f":"O","t":0},{"q":[[5.87,1.86],[6.12,2.16],[6.16,2.06],[5.91,1.76]],"y0":0,"y1":2.45,"f":"W","t":0},{"q":[[6.96,2.6],[10.04,2.06],[10.09,1.8],[7.0,2.34]],"y0":0,"y1":1.04,"f":"W","t":1},{"q":[[8.87,4.25],[10.22,3.82],[10.3,3.17],[8.67,3.53]],"y0":0,"y1":0.82,"f":"W","t":0},{"q":[[10.53,0.29],[11.68,1.27],[12.33,1.12],[11.19,0.13]],"y0":0,"y1":2.24,"f":"W","t":2},{"q":[[10.8,2.92],[11.75,4.04],[12.52,3.8],[11.59,2.68]],"y0":0,"y1":0.82,"f":"W","t":0},{"q":[[6.96,2.6],[10.04,2.06],[10.09,1.8],[7.0,2.34]],"y0":1.76,"y1":2.19,"f":"W","t":1}],"posts":[[7.36,2.58,1.04,1.76],[8.24,2.46,1.04,1.76],[9.08,2.31,1.04,1.76],[9.88,2.13,1.04,1.76]],"rounds":[[1.77,3.61,0.29,0.75],[3.72,2.64,0.25,0.75],[5.18,2.66,0.25,0.75],[3.41,4.21,0.29,0.75],[1.71,4.73,0.33,0.75],[1.59,6.18,0.35,0.75],[5.76,5.72,0.31,0.75],[5.99,6.76,0.34,0.75],[4.24,7.76,0.37,0.75],[3.01,8.42,0.4,0.75],[8.23,3.53,0.14,0.45],[8.44,4.08,0.14,0.45],[9.11,4.63,0.15,0.45],[9.74,4.45,0.15,0.45],[10.28,4.11,0.14,0.45],[10.58,3.57,0.13,0.45]],"arch":{"L":[5.97,2.12],"R":[12.52,1.52],"spring":2.6,"crown":4.58},"pier":{"a":[5.14,2.17],"b":[5.97,2.12],"h":5.92},"rpier":[[12.19,1.44],[12.52,1.52]],"scanner":[6.5,5.64],"wallL":[[0.03,2.8],[-1.44,9.38]],"wallB":[[0.03,2.8],[5.35,1.62]],"wallH":0.63};
  var CAMS = G.cam[0], CAMX = G.cam[1], CAMY = G.cam[2], PH0 = G.cam[3], CAM = G.cam[4];
  var SC = { x: G.scanner[0], y: 1.5, z: G.scanner[1] }, A0 = Math.PI * 0.6;
  var pts = [], pulse = { t0: 0, pt: null };
  seq.classList.add('seq-live');

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { return v * v * (3 - 2 * v); }
  function mix(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }

  // Brick arch: springs from L and R on the floor plan, and runs back from the opening
  var AL = G.arch.L, AR = G.arch.R, SPR = G.arch.spring, RISE = G.arch.crown - G.arch.spring, DEPTH = 2.2;
  var alen = Math.sqrt(Math.pow(AR[0] - AL[0], 2) + Math.pow(AR[1] - AL[1], 2));
  var NB = [(AR[1] - AL[1]) / alen, -(AR[0] - AL[0]) / alen];
  function vault(th, d) { var q = mix(AL, AR, (1 - Math.cos(th)) / 2); return [q[0] + NB[0] * d, SPR + RISE * Math.sin(th), q[1] + NB[1] * d]; }
  function inPoly(x, z, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      if ((poly[i][1] > z) !== (poly[j][1] > z) && x < (poly[j][0] - poly[i][0]) * (z - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
    }
    return c;
  }
  var PA = G.pier.a, PB = G.pier.b, PH = G.pier.h;

  function build() {
    pts = [];
    var dens = window.innerWidth < 700 ? 16 : 28;
    function add(x, y, z, c) {
      var az = Math.atan2(z - SC.z, x - SC.x) - A0;
      az = ((az % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      pts.push({ x: x, y: y, z: z, c: c, az: az / (2 * Math.PI), d: Math.sqrt(Math.pow(x - SC.x, 2) + Math.pow(y - SC.y, 2) + Math.pow(z - SC.z, 2)) });
    }
    function area(n, f) { for (var i = 0; i < n * dens; i++) f(); }
    function wall(a, b, h, c) { var len = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)); area(len * h, function () { var q = mix(a, b, Math.random()); add(q[0], rnd(0, h), q[1], c); }); }
    area(16 * 9.5, function () { var x = rnd(-2, 14), z = rnd(0, 9.5); if (inPoly(x, z, G.floor)) add(x, 0, z, 0); });
    wall(G.wallB[0], G.wallB[1], G.wallH, 1); wall(G.wallL[0], mix(G.wallL[0], G.wallL[1], 0.8), G.wallH, 1);
    var bl = [AL[0] + NB[0] * DEPTH, AL[1] + NB[1] * DEPTH], br = [AR[0] + NB[0] * DEPTH, AR[1] + NB[1] * DEPTH];
    wall(AL, bl, SPR, 1); wall(AR, br, SPR, 1);
    area(alen * (SPR + RISE) * 0.9, function () { var f = Math.random(), y = rnd(0, SPR + RISE), u = 2 * f - 1; if (y < SPR + RISE * Math.sqrt(1 - u * u)) { var q = mix(bl, br, f); add(q[0], y, q[1], 1); } });
    area(alen * 1.3 * DEPTH * 1.5, function () { var v = vault(rnd(0, Math.PI), rnd(0, DEPTH)); add(v[0], v[1], v[2], 2); });
    wall(PA, PB, PH, 2); wall(PA, [PA[0] + NB[0] * 0.9, PA[1] + NB[1] * 0.9], PH, 2);
    pts.sort(function (a, b) { return a.c - b.c; });
  }

  var ORANGE = 'rgba(222,140,84,0.6)', WHITE = 'rgba(255,255,255,0.13)';
  var cph = 1, sph = 0, el = 0.4, ce = Math.cos(el), se = Math.sin(el);
  // Project a point with the real slide's camera, then frame it like the photos (cover, 70% 50%)
  function P(x, y, z) {
    var dx = x - 6.2, dz = z - 4.0;
    var xr = dx * cph - dz * sph, zr = dx * sph + dz * cph;
    var f = CAM / (CAM - (zr * ce + y * se));
    return [ox + (CAMX + xr * f * CAMS) * k, oy + (CAMY + (zr * se - y * ce) * f * CAMS) * k];
  }
  function line(a, b) { var A = P(a[0], a[1], a[2]), B = P(b[0], b[1], b[2]); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); }
  function poly(a) { ctx.beginPath(); ctx.moveTo(a[0][0], a[0][1]); for (var i = 1; i < a.length; i++) ctx.lineTo(a[i][0], a[i][1]); ctx.closePath(); }
  function arcAt(d) { for (var i = 0; i <= 24; i++) { var v = vault(Math.PI * i / 24, d), q = P(v[0], v[1], v[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } }
  function ring(x, y, z, r) { for (var i = 0; i <= 18; i++) { var th = 2 * Math.PI * i / 18, q = P(x + r * Math.cos(th), y, z + r * Math.sin(th)); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } }

  function size() {
    var r = cv.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    k = Math.max(W / IW, H / IH); S = CAMS * k;
    ox = (W - IW * k) * POSX; oy = (H - IH * k) * 0.5;
  }
  function setHud(t) { if (hud && t !== lastHud) { lastHud = t; hud.textContent = t; } }

  function draw(now, tt) {
    var t = now / 1000, T = tt;
    var scan = clamp((T - START[1]) / 4), model = clamp((T - START[2]) / 3.2);
    var ph = PH0 + Math.sin(t * 0.35) * 0.012;
    cph = Math.cos(ph); sph = Math.sin(ph);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W, H) * 0.75);
    g.addColorStop(0, '#151b25'); g.addColorStop(1, '#07080b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Site outline: clear for "site", faint once the scan takes over
    var shell = 0.66 - 0.44 * ease(clamp(scan * 3));
    ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(214,226,244,' + shell + ')';
    ctx.beginPath();
    G.floor.forEach(function (q, i) { var a = P(q[0], 0, q[1]); if (i) ctx.lineTo(a[0], a[1]); else ctx.moveTo(a[0], a[1]); });
    var wb = G.wallB, wl = G.wallL, wh = G.wallH, wl2 = mix(wl[0], wl[1], 1);
    line([wb[0][0], wh, wb[0][1]], [wb[1][0], wh, wb[1][1]]); line([wb[1][0], 0, wb[1][1]], [wb[1][0], wh, wb[1][1]]); line([wb[0][0], 0, wb[0][1]], [wb[0][0], wh, wb[0][1]]);
    line([wl[0][0], wh, wl[0][1]], [wl2[0], wh, wl2[1]]);
    var bl = [AL[0] + NB[0] * DEPTH, AL[1] + NB[1] * DEPTH], br = [AR[0] + NB[0] * DEPTH, AR[1] + NB[1] * DEPTH];
    line([AL[0], 0, AL[1]], [AL[0], SPR, AL[1]]); line([AR[0], 0, AR[1]], [AR[0], SPR, AR[1]]); line([br[0], 0, br[1]], [br[0], SPR, br[1]]);
    line([AR[0], 0, AR[1]], [br[0], 0, br[1]]); line([AR[0], SPR, AR[1]], [br[0], SPR, br[1]]); line([AL[0], SPR, AL[1]], [bl[0], SPR, bl[1]]);
    var c0 = vault(Math.PI / 2, 0), c1 = vault(Math.PI / 2, DEPTH); line(c0, c1);
    arcAt(0); arcAt(DEPTH);
    var pa2 = [PA[0] + NB[0] * 0.9, PA[1] + NB[1] * 0.9];
    line([PA[0], 0, PA[1]], [PA[0], PH, PA[1]]); line([PB[0], SPR, PB[1]], [PB[0], PH, PB[1]]); line([PA[0], 0, PA[1]], [PB[0], 0, PB[1]]);
    line([pa2[0], 0, pa2[1]], [pa2[0], PH, pa2[1]]); line([PA[0], 0, PA[1]], [pa2[0], 0, pa2[1]]);
    ctx.stroke();

    // Point cloud: floor in blue, walls in grey, brick arch in orange
    var win = [], cloudA = 1 - 0.5 * ease(clamp(model * 2)), ps = Math.max(1.2, S / 26);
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

    // The design rises from the floor as the scan line passes, left to right
    if (model > 0) {
      ctx.lineWidth = 1.2;
      var lineX = sweepX(model);
      var grow = function (x, z) { return ease(clamp((lineX - Math.max(0, P(x, 0, z)[0])) / (W * 0.13))); };
      G.blocks.forEach(function (b) {
        var q = b.q, gk = grow(Math.min(q[0][0], q[3][0]), q[0][1]);
        if (gk <= 0) return;
        var y1 = b.y0 + (b.y1 - b.y0) * gk;
        var lo = q.map(function (c) { return P(c[0], b.y0, c[1]); }), hi = q.map(function (c) { return P(c[0], y1, c[1]); });
        ctx.fillStyle = b.f === 'O' ? ORANGE : WHITE; ctx.strokeStyle = 'rgba(255,255,255,' + (0.92 * gk) + ')';
        [[3, 2], [2, 1], [0, 3], [0, 1]].forEach(function (e) { poly([lo[e[0]], lo[e[1]], hi[e[1]], hi[e[0]]]); ctx.fill(); ctx.stroke(); });
        poly(hi); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.strokeStyle = 'rgba(255,255,255,' + (0.4 * gk) + ')';
        if (b.t === 1) for (var f = 0.05; f < 1; f += 0.05) { var m = mix(q[0], q[1], f); line([m[0], b.y0, m[1]], [m[0], y1, m[1]]); }
        if (b.t === 2) for (var sh = 0.45; sh < y1; sh += 0.42) line([q[0][0], sh, q[0][1]], [q[1][0], sh, q[1][1]]);
        ctx.stroke();
        if (b.t === 2) {
          ctx.strokeStyle = 'rgba(255,255,255,' + (0.92 * gk) + ')';
          [[0, 1], [3, 2]].forEach(function (e, n) {
            ctx.beginPath();
            for (var i = 0; i <= 20; i++) { var th = Math.PI * i / 20, c = mix(q[e[0]], q[e[1]], (1 - Math.cos(th)) / 2), a = P(c[0], y1 + 0.9 * gk * Math.sin(th), c[1]); if (i) ctx.lineTo(a[0], a[1]); else ctx.moveTo(a[0], a[1]); }
            if (!n) { ctx.fillStyle = WHITE; ctx.fill(); }
            ctx.stroke();
          });
        }
      });
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      G.rounds.forEach(function (r) {
        var rk = grow(r[0] - r[2], r[1]);
        if (rk <= 0) return;
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.85 * rk) + ')';
        ctx.beginPath(); line([r[0], 0, r[1]], [r[0], r[3] * rk, r[1]]); ctx.stroke();
        ctx.beginPath(); ring(r[0], r[3] * rk, r[1], r[2]); ctx.fill(); ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath();
      G.posts.forEach(function (p) { var pk = grow(p[0], p[1]); if (pk > 0) line([p[0], p[2], p[1]], [p[0], p[2] + (p[3] - p[2]) * pk, p[1]]); }); ctx.stroke();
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
