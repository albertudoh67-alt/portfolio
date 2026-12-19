(function () {
  'use strict';

  var button = document.getElementById('date-btn');
  var output = document.getElementById('today');

  if (!button || !output) { return; }

  button.addEventListener('click', function () {
    var today = new Date();
    output.textContent = 'Today is ' + today.toLocaleDateString('en-IE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  });
})();