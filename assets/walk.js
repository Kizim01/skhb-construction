// Background point cloud film (Paddington Square, then Notting Hill): wide cut on computers and
// sideways tablets, 3:4 cut on upright tablets, full-screen tall cut on phones.
// Visitors who ask for less motion or less data get a still frame instead.
(function () {
  var box = document.querySelector('.walk-bg');
  var video = box && box.querySelector('video');
  var btn = document.querySelector('.walk-toggle');
  if (!video) return;
  var tall = window.matchMedia('(max-aspect-ratio: 3/5)');
  var pad = window.matchMedia('(max-aspect-ratio: 1/1)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var saver = navigator.connection && navigator.connection.saveData;
  var stopped = false;
  var turn = 0;

  function show() { box.classList.add('ready'); }
  function label() {
    btn.classList.toggle('paused', video.paused);
    btn.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
  }
  function load() {
    var base = 'videos/scan-glide-' + (tall.matches ? 'tall' : pad.matches ? 'pad' : 'wide');
    video.poster = base + '.jpg';
    show();
    if (calm.matches || saver) { turn++; video.removeAttribute('src'); video.load(); btn.hidden = true; return; }
    var mine = ++turn;
    smallFile(function (av1) {
      if (mine !== turn) return;
      video.src = base + (av1 ? '-av1.mp4' : '.mp4');
      btn.hidden = false;
      if (!stopped) { var p = video.play(); if (p) p.catch(label); }
    });
  }
  // On mobile data or a slow line, play the AV1 copy: half the download, slightly softer.
  // Only for devices with a video chip for it; everyone else gets the sharpest file.
  function smallFile(done) {
    var mc = navigator.mediaCapabilities;
    var net = navigator.connection;
    var slow = net && (tall.matches || !pad.matches) && (net.type === 'cellular' || net.downlink < 8);
    if (!slow || !mc || !mc.decodingInfo) { done(false); return; }
    var size = tall.matches ? [1440, 3120] : [2560, 1440];
    mc.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.12M.08"', width: size[0], height: size[1], bitrate: 9000000, framerate: 30 } })
      .then(function (i) { done(i.supported && i.smooth && i.powerEfficient); }, function () { done(false); });
  }

  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  btn.addEventListener('click', function () {
    stopped = !video.paused;
    if (stopped) video.pause(); else video.play();
  });
  [tall, pad, calm].forEach(function (m) { if (m.addEventListener) m.addEventListener('change', load); });
  // Let the page itself load first
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
