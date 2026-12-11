(function () {
  // 1. Filter the herb cards by how much direct sun the visitor's spot gets.
  var chips = document.querySelectorAll('.chip');
  var herbs = document.querySelectorAll('.herb');
  var note = document.getElementById('filter-note');
  var labels = { full: '6+ hours of sun', part: '3–6 hours of sun' };

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var sun = chip.getAttribute('data-sun');
      var shown = 0;

      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      herbs.forEach(function (herb) {
        var fits = sun === 'all' || herb.getAttribute('data-sun').split(' ').indexOf(sun) !== -1;
        herb.hidden = !fits;
        if (fits) shown++;
      });

      note.textContent = sun === 'all'
        ? 'Showing all ' + shown + ' herbs.'
        : 'Showing ' + shown + ' herbs that do well with ' + labels[sun] + '.';
    });
  });

  // 2. Soft blue spotlight that follows the mouse.
  var spotlight = document.querySelector('.spotlight');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (spotlight && !reduceMotion) {
    document.addEventListener('mousemove', function (e) {
      spotlight.style.background =
        'radial-gradient(600px circle at ' + e.clientX + 'px ' + e.clientY + 'px, rgba(29, 78, 216, 0.15), transparent 80%)';
    });
  }

  // 3. Highlight the nav link for the section currently on screen.
  var links = document.querySelectorAll('.nav a');
  var sections = Array.prototype.map.call(links, function (a) {
    return document.querySelector(a.getAttribute('href'));
  });

  function updateActive() {
    var current = 0;
    var line = window.innerHeight * 0.33;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= line) current = i;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections.length - 1;
    }
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', updateActive, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();
})();
