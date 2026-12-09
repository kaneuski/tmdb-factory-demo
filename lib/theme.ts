export type Theme = "light" | "dark";

// Name of the value kept in browser storage (`localStorage`).
export const THEME_STORAGE_KEY = "reel-good-theme";

// Runs in the page <head>, before the first paint. It sets `data-theme` on <html>.
// Order: saved choice, then device preference, then light. It must never throw.
// Browser storage, the media check, and the document are read as globals so a test
// can pass stubs in their place.
export const THEME_INIT_SCRIPT = `(function () {
  var theme = "light";
  try {
    var saved = null;
    try {
      saved = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    } catch (e) {}
    if (saved === "light" || saved === "dark") {
      theme = saved;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", theme);
})();`;
