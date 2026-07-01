/* ------------------------------------------------------------
   Theme handling: dark / light mode.
   - By default the site follows the system setting
     (via CSS prefers-color-scheme).
   - If the user clicks the toggle, their choice is saved in
     localStorage and overrides the system setting.
   This script is loaded in <head> (synchronously) so the saved
   theme is applied before the page paints — avoiding any flash.
   ------------------------------------------------------------ */

(function () {
  // 1. Apply saved preference immediately (runs during <head> parse).
  try {
    var saved = localStorage.getItem("theme"); // "dark" | "light" | null
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  } catch (e) {
    /* localStorage unavailable — just fall back to system setting */
  }

  // 2. Wire up the toggle button once the DOM is ready.
  function systemPrefersDark() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  }

  function currentTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return systemPrefersDark() ? "dark" : "light";
  }

  function updateButton(btn) {
    var isDark = currentTheme() === "dark";
    // Show the icon of the mode you'll switch TO.
    btn.textContent = isDark ? "\u2600\uFE0F" : "\uD83C\uDF19"; // ☀️ / 🌙
    btn.setAttribute(
      "aria-label",
      isDark ? "切换到浅色模式" : "切换到深色模式"
    );
    btn.setAttribute("title", isDark ? "浅色模式" : "深色模式");
  }

  function init() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    updateButton(btn);
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      updateButton(btn);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
