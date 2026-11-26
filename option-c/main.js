/* Option C: Craftsman copper. Small, progressive enhancements only. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Slow image reveal. Images are visible by default; the hidden state only
     applies when <html class="js"> and motion is allowed. */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var showAll = function () { reveals.forEach(function (el) { el.classList.add("is-in"); }); };
  if (reduceMotion) {
    showAll();
  } else {
    /* A plain scroll check (five elements) rather than IntersectionObserver,
       so the reveal also completes in headless renderers and old browsers. */
    var pending = reveals.slice();
    var check = function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      pending = pending.filter(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) { el.classList.add("is-in"); return false; }
        return true;
      });
      if (!pending.length) { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); }
    };
    var queued = false;
    var onScroll = function () {
      if (!queued) { queued = true; window.requestAnimationFrame(function () { queued = false; check(); }); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    check();
  }

  /* Subtle parallax on the hero photo, desktop only, after the reveal finishes. */
  var heroFig = document.querySelector(".hero__figure");
  var heroImg = document.querySelector(".hero__img");
  if (heroFig && heroImg && !reduceMotion && window.matchMedia("(min-width: 1024px)").matches) {
    var ticking = false;
    var update = function () {
      var rect = heroFig.getBoundingClientRect();
      var offset = Math.max(-40, Math.min(40, rect.top * -0.08));
      heroFig.style.setProperty("--parallax", offset.toFixed(1) + "px");
      ticking = false;
    };
    setTimeout(function () {
      heroFig.classList.add("parallax-on");
      update();
      window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
      }, { passive: true });
    }, 2700);
  }

  /* Preview form: show the leak warning, never send anything. */
  var form = document.getElementById("preview-form");
  if (form) {
    var leak = form.querySelector(".leak");
    var status = document.getElementById("form-status");
    form.querySelectorAll('input[name="leaking"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        var yes = form.querySelector('input[name="leaking"]:checked').value === "yes";
        leak.classList.toggle("is-leaking", yes);
        /* Announce through a live region that is always in the page (WCAG 4.1.3). */
        var live = document.getElementById("leak-live");
        if (live) live.textContent = yes ? "Shut off your water now and call (817) 555-0143." : "";
      });
    });
    // Submit stays disabled without JS so a preview form can never send anything.
    var submitBtn = form.querySelector('[data-submit]');
    if (submitBtn) submitBtn.disabled = false;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent = "Preview only. Nothing was sent.";
    });
  }
})();
