(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "divyansh-portfolio-theme";
  let preferredTheme;

  try {
    preferredTheme = localStorage.getItem(storageKey);
  } catch {
    // Theme still works when storage is unavailable.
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

    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.setAttribute("aria-pressed", String(theme === "dark"));
    });
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();

    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.hidden = false;
      button.addEventListener("click", toggleTheme);
    });

    systemTheme.addEventListener("change", applyTheme);
  });

  function toggleTheme() {
    preferredTheme = currentTheme() === "dark" ? "light" : "dark";

    try {
      localStorage.setItem(storageKey, preferredTheme);
    } catch {
      // Apply the choice even when storage is unavailable.
    }

    applyTheme();
  }
})();
