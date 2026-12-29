// Background point cloud film (Paddington Square, then Notting Hill): wide cut on computers, tall cut on phones.
// Visitors who ask for less motion or less data get a still frame instead.
(function () {
  var box = document.querySelector('.walk-bg');
  var video = box && box.querySelector('video');
  var btn = document.querySelector('.walk-toggle');
  if (!video) return;
  var tall = window.matchMedia('(max-aspect-ratio: 4/5)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var saver = navigator.connection && navigator.connection.saveData;
  var stopped = false;

  function show() { box.classList.add('ready'); }
  function label() {
    btn.classList.toggle('paused', video.paused);
    btn.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
  }
  function load() {
    var base = 'videos/' + (tall.matches ? 'scan-glide-tall' : 'scan-walk-wide');
    video.poster = base + '.jpg';
    show();
    if (calm.matches || saver) { video.removeAttribute('src'); video.load(); btn.hidden = true; return; }
    video.src = base + '.mp4';
    btn.hidden = false;
    if (!stopped) { var p = video.play(); if (p) p.catch(label); }
  }

  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  btn.addEventListener('click', function () {
    stopped = !video.paused;
    if (stopped) video.pause(); else video.play();
  });
  [tall, calm].forEach(function (m) { if (m.addEventListener) m.addEventListener('change', load); });
  // Let the page itself load first
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
