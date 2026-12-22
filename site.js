// Small touches only: the phone menu, and embers that brighten near the pointer.
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var button = document.querySelector(".menu-button");
  var nav = document.getElementById("site-nav");
  if (button && nav) {
    button.hidden = false;
    button.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Close" : "Menu";
    });
  }

  var field = document.getElementById("field");
  if (!field) return;
  var embers = Array.prototype.slice.call(field.querySelectorAll(".ember"));
  var pending = false, px = 0, py = 0;

  function warm() {
    pending = false;
    embers.forEach(function (e) {
      var c = e.lastElementChild.getBoundingClientRect();
      if (!c.width) return;
      var d = Math.hypot(c.left + c.width / 2 - px, c.top + c.height / 2 - py);
      e.style.setProperty("--a", Math.max(0, 1 - d / 190).toFixed(2));
    });
  }
  field.addEventListener("pointermove", function (ev) {
    px = ev.clientX; py = ev.clientY;
    if (!pending) { pending = true; requestAnimationFrame(warm); }
  });
  field.addEventListener("pointerleave", function () {
    embers.forEach(function (e) { e.style.removeProperty("--a"); });
  });
})();
