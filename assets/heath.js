// Hampstead Heath over time: a slider through the years, a split you can drag, and the 2015 model
const $ = (s) => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const names = { 2015: 'August 2015', 2017: 'August 2017', 2021: 'February 2021' };
const views = {
  above: ['From above', [2015, 2017, 2021]],
  hill: ['From the hill', [2015, 2021]],
  'north-east': ['From the north-east', [2015, 2021]],
  east: ['From the east', [2015, 2017]],
  north: ['From the north', [2015, 2017]],
};
const stage = $('.yr-stage'), pics = $('.yr-pics'), layers = [...pics.querySelectorAll('img')], line = $('.yr-line');
const tagA = $('.yr-a'), tagB = $('.yr-b'), range = $('#yr'), marks = $('.yr-marks'), play = $('.yr-play'), list = $('.yr-views');
// split: null = the slider fades between dates. A number = the picture is split there (percent),
// with 2015 on the left and date number `late` on the right.
let years = views.above[1], cur = 'above', split = null, late = 2, playing = 0;

function draw() {
  const n = years.length - 1, v = range.value / 100 * n, near = Math.round(v), s = split !== null;
  layers.forEach((im, i) => {
    im.style.clipPath = s && i ? `inset(0 0 0 ${split}%)` : 'none';
    im.style.opacity = i > n ? 0 : i === 0 ? 1 : s ? +(i === late) : Math.max(0, Math.min(1, v - i + 1));
  });
  line.hidden = !s; line.style.left = split + '%';
  tagA.textContent = names[years[s ? 0 : near]]; tagB.textContent = names[years[late]];
  tagA.hidden = s && split < 16; tagB.hidden = !s || split > 84;
  range.setAttribute('aria-valuetext', names[years[near]]);
  marks.childNodes.forEach((b, i) => b.setAttribute('aria-pressed', !s && i === near));
}
function setYear(p) {
  split = null; range.value = p;
  late = Math.max(1, Math.round(p / 100 * (years.length - 1))); if (p < 1) late = years.length - 1;
  draw();
}
function stop() { playing = 0; play.textContent = 'Play'; }
const src = (k, y) => `images/heath/${k}-${y}`;
async function show(k) {
  stop(); cur = k;
  list.childNodes.forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === k));
  pics.classList.add('swap');
  await new Promise((r) => setTimeout(r, still ? 0 : 300));
  if (cur !== k) return;
  years = views[k][1];
  marks.replaceChildren(...years.map((y, i) => {
    const b = document.createElement('button'), at = i / (years.length - 1) * 100;
    b.type = 'button'; b.textContent = y; b.style.left = at + '%'; b.onclick = () => { stop(); setYear(at); };
    return b;
  }));
  await fill(k);
  if (cur !== k) return;
  setYear(0); pics.classList.remove('swap');
}
function fill(k) {
  return Promise.all(layers.map((im, i) => {
    const y = views[k][1][i];
    im.alt = y ? `The pond, ${views[k][0].toLowerCase()}, ${names[y]}` : '';
    if (!y) return;
    im.srcset = `${src(k, y)}-900.webp 900w, ${src(k, y)}.webp 1800w`; im.src = src(k, y) + '.webp';
    return im.decode().catch(() => {});
  }));
}
for (const k in views) {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.k = k; b.textContent = views[k][0]; b.onclick = () => { if (k !== cur) show(k); };
  list.append(b);
}
range.addEventListener('input', () => { stop(); setYear(+range.value); });
play.addEventListener('click', () => {
  if (playing) return stop();
  const id = playing = performance.now(), n = years.length - 1; play.textContent = 'Stop';
  // Hold each date for 1.2 seconds, then fade for 1.6
  requestAnimationFrame(function step(t) {
    if (playing !== id) return;
    const u = Math.max(0, t - id) / 2800, i = Math.floor(u), f = Math.max(0, ((u - i) * 2800 - 1200) / 1600);
    if (i >= n) { setYear(100); return stop(); }
    setYear((i + (still ? 0 : f * f * (3 - 2 * f))) / n * 100);
    requestAnimationFrame(step);
  });
});
let drag = false;
const move = (e) => { const r = pics.getBoundingClientRect(); stop(); split = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); draw(); };
stage.addEventListener('pointerdown', (e) => { if (e.button) return; drag = true; move(e); });
addEventListener('pointermove', (e) => { if (drag) move(e); });
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { drag = false; });
stage.addEventListener('dragstart', (e) => e.preventDefault());
show('above');

// The 2015 model, in our own viewer. Loaded only when asked for
const box = $('#model'), open = box.querySelector('.open'), close = box.querySelector('.close'), msg = box.querySelector('.msg');
let unmount = null, turn = 0;
function shut() { turn++; if (unmount) unmount(); unmount = null; box.classList.remove('on'); close.hidden = true; open.hidden = false; msg.textContent = ''; }
open.addEventListener('click', async () => {
  const mine = ++turn;
  open.hidden = true; close.hidden = false; msg.textContent = 'Loading the 3D model';
  box.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' });
  const failed = () => { if (mine === turn) { shut(); msg.textContent = 'The 3D model did not load. Please try again.'; } };
  try {
    const m = await import('./model-viewer.js');
    if (mine !== turn) return;
    unmount = m.mount(box, {
      src: 'models/heath-pond.glb', view: [0.5, 0.9, 0.62],
      onProgress: (p) => { if (p !== null && mine === turn) msg.textContent = `Loading the 3D model, ${Math.round(p * 100)}%`; },
      onReady: () => { msg.textContent = ''; box.classList.add('on'); box.querySelector('canvas').setAttribute('aria-label', '3D model of the pond in August 2015'); },
      onError: failed,
    });
  } catch (e) { failed(); }
});
close.addEventListener('click', () => { shut(); open.focus(); });
