(() => {

  // ==========================================
  // DIVYANSH PATHAK — WEBSITE LOADER
  // ==========================================

  const base = new URL(
    ".",
    document.currentScript.src
  );

  const root = document.documentElement;

  const storageKey =
    "divyansh-portfolio-theme";

  const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
  );

  let preferredTheme;

  // ==========================================
  // SAVED THEME
  // ==========================================

  try {

    preferredTheme =
      localStorage.getItem(storageKey);

  } catch {}

  function currentTheme() {

    if (
      preferredTheme === "light" ||
      preferredTheme === "dark"
    ) {

      return preferredTheme;

    }

    return systemTheme.matches
      ? "dark"
      : "light";

  }

  // ==========================================
  // APPLY THEME
  // ==========================================

  function applyTheme() {

    const theme = currentTheme();

    root.dataset.theme = theme;

    document.querySelectorAll(
      "[data-theme-toggle]"
    ).forEach(button => {

      button.hidden = false;

      button.setAttribute(
        "aria-pressed",
        String(theme === "dark")
      );

    });

  }

  applyTheme();

  systemTheme.addEventListener(
    "change",
    applyTheme
  );

  // ==========================================
  // SHARED STYLESHEETS
  // ==========================================

  function loadCSS(filename) {

    const url = new URL(
      filename,
      base
    ).href;

    const exists = Array.from(

      document.querySelectorAll(
        'link[rel="stylesheet"]'
      )

    ).some(link => link.href === url);

    if (exists) return;

    const stylesheet =
      document.createElement("link");

    stylesheet.rel = "stylesheet";

    stylesheet.href = url;

    document.head.append(stylesheet);

  }

  loadCSS("animations.css");

  loadCSS("showcase.css");

  // ==========================================
  // FAVICON AND SLEEPING MUFFIN
  // ==========================================

  const favicon =

    document.querySelector(
      'link[rel="icon"]'
    ) ||

    document.createElement("link");

  favicon.rel = "icon";

  favicon.type = "image/svg+xml";

  function updateFavicon() {

    const filename = document.hidden

      ? "assets/sleep.svg"

      : "assets/favicon.svg";

    favicon.href = new URL(
      filename,
      base
    ).href;

  }

  updateFavicon();

  document.head.append(favicon);

  document.addEventListener(
    "visibilitychange",
    updateFavicon
  );

  // ==========================================
  // THEME SWITCHER
  // ==========================================

  function toggleTheme() {

    preferredTheme =

      currentTheme() === "dark"

        ? "light"

        : "dark";

    try {

      localStorage.setItem(
        storageKey,
        preferredTheme
      );

    } catch {}

    applyTheme();

  }

  // ==========================================
  // JAVASCRIPT LOADER
  // ==========================================

  function loadScript(filename) {

    const url = new URL(
      filename,
      base
    ).href;

    const exists = Array.from(

      document.scripts

    ).some(script => script.src === url);

    if (exists) return;

    const script =
      document.createElement("script");

    script.src = url;

    script.async = false;

    script.addEventListener("error", () => {

      console.warn(
        "Could not load:",
        filename
      );

    });

    document.head.append(script);

  }

  // ==========================================
  // INITIALIZE WEBSITE
  // ==========================================

  document.addEventListener(

    "DOMContentLoaded",

    () => {

      applyTheme();

      document.querySelectorAll(

        "[data-theme-toggle]"

      ).forEach(button => {

        button.addEventListener(
          "click",
          toggleTheme
        );

      });

      // Navigation and reading progress

      loadScript("navigation.js");

      // Travelling cat

      loadScript("companion.js");

      // Publication illustrations,
      // project gallery and article demos

      loadScript("showcase.js");

      // Muffin's personality and statistics

      loadScript("muffin.js");

      // Homepage-only features

      if (document.querySelector(".scene")) {

        loadScript("terminal.js");

        loadScript("meteors.js");

      }

    }

  );

})();

// END OF THEME.JS
