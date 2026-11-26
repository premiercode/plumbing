/* Option B: Neighborhood shop. Small, progressive enhancements only; the page works without this file. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canObserve = 'IntersectionObserver' in window;

  /* 1. Line drawings "draw themselves" when they scroll into view. */
  if (!reduceMotion && canObserve) {
    // Tag every stroke that should draw in (pathLength="1" marks them in the markup).
    document.querySelectorAll('.draw [pathLength]').forEach(function (el) { el.classList.add('dl'); });
    root.classList.add('motion');
    var drawObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          drawObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('.draw').forEach(function (el) {
      // Anything already on screen at load draws right away; the rest draws as it scrolls in.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        el.classList.add('is-drawn');
      } else {
        drawObserver.observe(el);
      }
    });
  }

  /* 2. Floating call button: tuck it away while the hero phone number is on screen. */
  var floatCall = document.querySelector('.float-call');
  var heroPhone = document.querySelector('.hero-phone-block');
  if (floatCall && heroPhone && canObserve) {
    floatCall.classList.add('is-hidden');
    new IntersectionObserver(function (entries) {
      floatCall.classList.toggle('is-hidden', entries[0].isIntersecting);
    }).observe(heroPhone);
  }

  /* 3. Preview form: show the leak warning (fallback for browsers without :has) and never send anything. */
  var form = document.querySelector('.request-form');
  if (!form) return;

  var leakAlert = form.querySelector('.leak-alert');
  var leakYes = form.querySelector('#leak-yes');
  form.querySelectorAll('input[name="leaking"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      if (leakAlert) leakAlert.classList.toggle('is-visible', leakYes.checked);
      /* Announce through a live region that is always in the page (WCAG 4.1.3). */
      var live = document.getElementById('leak-live');
      if (live) live.textContent = leakYes.checked ? 'Shut off your water now and call (817) 555-0143.' : '';
    });
  });

  var status = form.querySelector('.form-status');
  // Submit stays disabled without JS so a preview form can never send anything.
  var submitBtn = form.querySelector('[data-submit]');
  if (submitBtn) submitBtn.disabled = false;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (status) status.textContent = 'Preview only. Nothing was sent.';
  });
})();
