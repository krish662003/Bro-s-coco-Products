(function () {
  'use strict';

  // Mobile menu toggle
  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Contact form – submit via Formspree (works on GitHub Pages)
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;

      var formData = new FormData(form);
      var action = form.getAttribute('action');

      fetch(action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            btn.textContent = 'Inquiry sent! We\'ll get back soon.';
            form.reset();
          } else {
            btn.textContent = 'Something went wrong. Try emailing us.';
          }
        })
        .catch(function () {
          btn.textContent = 'Something went wrong. Try emailing us.';
        })
        .finally(function () {
          setTimeout(function () {
            btn.textContent = originalText;
            btn.disabled = false;
          }, 4000);
        });
    });
  }
})();
