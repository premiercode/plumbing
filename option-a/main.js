/* Option A: Emergency first. Progressive enhancement only: the page is complete without this file. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Scroll reveal. Elements are visible by default; .js turns on the hidden start state. */
  if ("IntersectionObserver" in window && !reduceMotion) {
    root.classList.add("js");
    var groups = new Map();
    document.querySelectorAll(".reveal").forEach(function (el) {
      var parent = el.parentElement;
      var i = groups.get(parent) || 0;
      el.style.setProperty("--d", Math.min(i, 6) * 70 + "ms");
      groups.set(parent, i + 1);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* "Print this card": prints only the While you wait section. */
  var printBtn = document.querySelector("[data-print-card]");
  if (printBtn && typeof window.print === "function") {
    printBtn.hidden = false;
    printBtn.addEventListener("click", function () {
      document.body.classList.add("print-wait");
      window.print();
    });
    window.addEventListener("afterprint", function () {
      document.body.classList.remove("print-wait");
    });
  }

  /* Preview form: never sends anything. */
  var form = document.getElementById("schedule-form");
  if (form) {
    var submit = form.querySelector("[data-submit]");
    var status = form.querySelector("[data-status]");
    var alertLine = document.getElementById("leak-alert");
    if (submit) submit.disabled = false;

    /* Announce the leak alert through a live region that is always in the page (WCAG 4.1.3). */
    var live = document.getElementById("leak-live");
    form.querySelectorAll('input[name="leaking"]').forEach(function (r) {
      r.addEventListener("change", function () {
        if (live) live.textContent = form.querySelector("#leak-yes").checked ? "Shut off your water now and call (817) 555-0143." : "";
      });
    });

    /* Fallback for browsers without :has() */
    var supportsHas = window.CSS && CSS.supports && CSS.supports("selector(:has(*))");
    if (!supportsHas && alertLine) {
      form.querySelectorAll('input[name="leaking"]').forEach(function (r) {
        r.addEventListener("change", function () {
          alertLine.classList.toggle("is-on", form.querySelector("#leak-yes").checked);
        });
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      /* Honeypot: bots fill it. Either way, nothing leaves the page. */
      status.textContent = "Preview only. Nothing was sent.";
    });
  }
})();
