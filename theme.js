(() => {

  // ==========================================
  // WEBSITE ROOT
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
  // LOAD SAVED THEME
  // ==========================================

  try {

    preferredTheme = localStorage.getItem(
      storageKey
    );

  } catch {

    // Continue when storage is unavailable.

  }

  // ==========================================
  // DETERMINE CURRENT THEME
  // ==========================================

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

  // Apply theme before the page becomes visible.

  applyTheme();

  systemTheme.addEventListener(

    "change",

    applyTheme

  );

  // ==========================================
  // LOAD SHARED ANIMATIONS
  // ==========================================

  const stylesheet =
    document.createElement("link");

  stylesheet.rel = "stylesheet";

  stylesheet.href = new URL(

    "animations.css",

    base

  ).href;

  document.head.append(stylesheet);

  // ==========================================
  // TOGGLE THEME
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

    } catch {

      // Continue without saving preferences.

    }

    applyTheme();

  }

  // ==========================================
  // SHARED SCRIPT LOADER
  // ==========================================

  function loadScript(filename) {

    const script =
      document.createElement("script");

    script.src = new URL(

      filename,

      base

    ).href;

    script.async = false;

    document.head.append(script);

  }

  // ==========================================
  // INITIALIZE WEBSITE
  // ==========================================

  document.addEventListener(

    "DOMContentLoaded",

    () => {

      applyTheme();

      // ======================================
      // HEADER AND LAMP THEME SWITCHES
      // ======================================

      document.querySelectorAll(

        "[data-theme-toggle]"

      ).forEach(button => {

        button.hidden = false;

        button.addEventListener(

          "click",

          toggleTheme

        );

      });

      // ======================================
      // EVERY PAGE
      // ======================================

      // Floating navigation and reading progress

      loadScript("navigation.js");

      // Travelling cat companion

      loadScript("companion.js");

      // ======================================
      // HOMEPAGE ONLY
      // ======================================

      if (document.querySelector(".scene")) {

        // Article previews

        loadScript("previews.js");

        // Interactive laptop terminal

        loadScript("terminal.js");

      }

    }

  );

})();

// END OF THEME.JS
