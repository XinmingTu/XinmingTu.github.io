// Shared by the figures in "How Far Are We from AI Solving Biology?".
// Each figure is its own page, shown in an iframe in the post. This script, loaded in <head>:
//   - follows the post's theme (html[data-theme] on the parent page), or the system theme when the
//     figure is opened on its own, and matches the post's background colour;
//   - sizes the iframe to the figure, so it never scrolls or clips.
// Figures that draw colours in JS listen for the "figtheme" event and redraw.
(function () {
  var root = document.documentElement, host = null, frame = null;
  try {
    if (window.parent !== window) { host = window.parent.document.documentElement; frame = window.frameElement; }
  } catch (e) { /* not same-origin: behave as a standalone page */ }
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function apply() {
    var theme = host ? (host.getAttribute("data-theme") === "dark" ? "dark" : "light") : (system.matches ? "dark" : "light");
    var bg = host ? window.parent.getComputedStyle(host).getPropertyValue("--global-bg-color").trim() : "";
    if (bg) root.style.setProperty("--bg", bg); else root.style.removeProperty("--bg");
    if (root.getAttribute("data-theme") === theme) return;
    root.setAttribute("data-theme", theme);
    window.dispatchEvent(new CustomEvent("figtheme", { detail: theme }));
  }
  apply();
  if (host) new MutationObserver(apply).observe(host, { attributes: true, attributeFilter: ["data-theme"] });
  else system.addEventListener("change", apply);

  document.addEventListener("DOMContentLoaded", function () {
    // Lets :hover tips open on tap in iOS Safari.
    document.addEventListener("touchstart", function () {}, { passive: true });
    if (!frame) return;
    root.classList.add("embedded");
    var fit = function () { frame.style.height = Math.ceil(document.body.getBoundingClientRect().height) + "px"; };
    new ResizeObserver(fit).observe(document.body);
    fit();
  });
})();
