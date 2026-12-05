// Home page: project filter and enquiry form
(function () {
  var chips = document.querySelectorAll('.chip[data-filter]');
  var tiles = document.querySelectorAll('.work-grid .tile');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { var on = c === chip; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      tiles.forEach(function (t) {
        var show = f === 'all' || t.dataset.kind === f;
        t.classList.toggle('hide', !show);
        t.classList.toggle('tile-flat', f !== 'all');
      });
    });
  });

  var form = document.querySelector('.contact-form');
  if (form && window.fetch && window.FormData) {
    var status = form.querySelector('.form-status');
    var btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = '';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('bad');
          form.reset(); status.textContent = 'Thanks, your message is on its way. We\'ll be in touch.';
        })
        .catch(function () {
          status.textContent = 'Sorry, that didn\'t send. Please call 07791 112982 or message us on WhatsApp.';
        })
        .finally(function () { btn.disabled = false; btn.textContent = 'Send enquiry'; });
    });
  }
})();
