// Category drawer: the menu button next to "Portfolio" opens it; the × button, a click on
// the dimmed page or Esc closes it. The page does not scroll while it is open, and focus moves
// into the drawer and back to the menu button.
(function () {
  var button = document.querySelector(".project-bar__menu");
  var drawer = button && document.getElementById(button.getAttribute("aria-controls"));
  if (!drawer) return;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var closeTimer = 0;

  var open = function () {
    clearTimeout(closeTimer);
    drawer.hidden = false;
    document.documentElement.style.overflow = "hidden";
    button.setAttribute("aria-expanded", "true");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { drawer.classList.add("is-open"); });
    });
    var panel = drawer.querySelector(".project-drawer__panel");
    if (panel) panel.focus({ preventScroll: true });
  };

  var close = function () {
    if (drawer.hidden) return;
    drawer.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    button.focus({ preventScroll: true });
    closeTimer = setTimeout(function () { drawer.hidden = true; }, reduceMotion.matches ? 0 : 380);
  };

  button.addEventListener("click", open);
  Array.prototype.forEach.call(drawer.querySelectorAll("[data-drawer-close]"), function (el) {
    el.addEventListener("click", close);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") close();
  });
  // Coming back with the browser's back button shows the page with the drawer closed
  window.addEventListener("pageshow", function () {
    drawer.classList.remove("is-open");
    drawer.hidden = true;
    document.documentElement.style.overflow = "";
    button.setAttribute("aria-expanded", "false");
  });
})();
