// Set the resolved appearance before the stylesheets paint. Keep the preference
// separate so a manual choice survives system changes and other UI updates.
(() => {
  "use strict";
  const root = document.documentElement;
  const key = "paperflow.desktop.theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const browserColor = document.querySelector('meta[name="theme-color"]');
  let preference = "system";

  function apply(value) {
    preference = value === "light" || value === "dark" ? value : "system";
    const dark = preference === "system" ? system.matches : preference === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    root.classList.toggle("sl-theme-dark", dark);
    browserColor.content = dark ? "#111b1b" : "#f8f8f4";

    const input = document.querySelector('.theme-picker input[value="' + preference + '"]');
    if (input) {
      input.checked = true;
      document.getElementById("themeChoice").textContent = input.getAttribute("aria-label");
    }
  }

  try { preference = localStorage.getItem(key); } catch { /* Storage may be disabled. */ }
  apply(preference);
  system.addEventListener("change", () => {
    if (preference === "system") apply(preference);
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
  document.addEventListener("DOMContentLoaded", () => {
    apply(preference);
    document.querySelector(".theme-picker").addEventListener("change", event => {
      apply(event.target.value);
      try { localStorage.setItem(key, preference); } catch { /* Still active on this page. */ }
    });
  });
})();
