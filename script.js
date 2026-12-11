// Filter the herb cards by how much direct sun the visitor's spot gets.
(function () {
  var chips = document.querySelectorAll('.chip');
  var herbs = document.querySelectorAll('.herb');
  var note = document.getElementById('filter-note');
  var labels = { all: 'all spots', full: '6+ hours of sun', part: '3–6 hours of sun' };

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var sun = chip.getAttribute('data-sun');
      var shown = 0;

      chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });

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
})();
