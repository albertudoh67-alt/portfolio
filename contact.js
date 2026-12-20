(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) { return; }

  var status = document.getElementById('form-status');
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name:    { test: function (v) { return v.trim().length >= 2; } },
    email:   { test: function (v) { return emailPattern.test(v.trim()); } },
    message: { test: function (v) { return v.trim().length >= 10; } }
  };

  function check(id) {
    var input = document.getElementById(id);
    var ok = rules[id].test(input.value);
    var field = input.closest('.field');
    field.classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }

  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('blur', function () { check(id); });
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('invalid')) { check(id); }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(rules).forEach(function (id) {
      if (!check(id) && !firstBad) { firstBad = document.getElementById(id); }
    });
    if (firstBad) {
      status.textContent = 'Please fix the highlighted fields.';
      firstBad.focus();
      return;
    }
  
      status.textContent = 'Thank you. Your message has been sent.';
    form.reset();
  });
})();

(function () {
  var form = document.getElementById('contact-form');
  var box = document.getElementById('message');
  var count = document.getElementById('msg-count');
  if (!form || !box || !count) return;
  function update() { count.textContent = box.value.length + ' / 1000 characters'; }
  box.addEventListener('input', update);
  form.addEventListener('reset', function () { setTimeout(update, 0); });
  update();
})();
