// Mobile menu, footer year, and date housekeeping for the schedule
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Today's date as YYYY-MM-DD in local time
  var d = new Date();
  var today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  // Hide activities that have ended
  var events = document.querySelectorAll('#events [data-end]');
  var shown = 0;
  events.forEach(function (li) {
    if (li.getAttribute('data-end') < today) li.classList.add('is-past'); else shown++;
  });
  var empty = document.getElementById('events-empty');
  if (empty && events.length && !shown) empty.hidden = false;

  // Strike out past parade nights and highlight the next one
  var next = null;
  document.querySelectorAll('.month li[data-date]').forEach(function (li) {
    var date = li.getAttribute('data-date');
    if (date < today) li.classList.add('is-past');
    else if (!next) next = li;
  });
  if (next) { next.classList.add('is-next'); next.setAttribute('aria-label', next.textContent + ', next parade night'); }
})();
