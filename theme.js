(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "divyansh-portfolio-theme";
  let preferredTheme;

  try {
    preferredTheme = localStorage.getItem(storageKey);
  } catch {
    // The theme can still be set for this page when storage is unavailable.
  }

  function currentTheme() {
    if (preferredTheme === "light" || preferredTheme === "dark") {
      return preferredTheme;
    }
    return systemTheme.matches ? "dark" : "light";
  }

  function applyTheme() {
    const theme = currentTheme();
    root.dataset.theme = theme;
    document.querySelector("[data-theme-toggle]")?.setAttribute("aria-pressed", String(theme === "dark"));
  }

  applyTheme();
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    applyTheme();
    button.hidden = false;
    button.addEventListener("click", () => {
      preferredTheme = currentTheme() === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preferredTheme);
      } catch {
        // Apply the choice even when storage is unavailable.
      }
      applyTheme();
    });
    systemTheme.addEventListener("change", applyTheme);
  });
})();
