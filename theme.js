(() => {

  // ========================================
  // WEBSITE ROOT
  // ========================================

  const base = new URL(
    ".",
    document.currentScript.src
  );

  const root =
    document.documentElement;

  const storageKey =
    "divyansh-portfolio-theme";

  const systemTheme =
    window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

  let preferredTheme;

  // ========================================
  // LOAD SAVED THEME
  // ========================================

  try {

    preferredTheme =
      localStorage.getItem(storageKey);

  } catch {

    // Continue when storage is unavailable.

  }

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

  // ========================================
  // APPLY THEME
  // ========================================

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

  // Apply before the page becomes visible.

  applyTheme();

  systemTheme.addEventListener(
    "change",
    applyTheme
  );

  // ========================================
  // LOAD THE ANIMATION STYLESHEET
  // ========================================

  const stylesheet =
    document.createElement("link");

  stylesheet.rel = "stylesheet";

  stylesheet.href = new URL(
    "animations.css",
    base
  ).href;

  document.head.append(stylesheet);

  // ========================================
  // THEME TOGGLE
  // ========================================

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

      // Continue without saved preferences.

    }

    applyTheme();

  }

  // ========================================
  // LOAD ADDITIONAL JAVASCRIPT
  // ========================================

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

  // ========================================
  // INITIALIZE WEBSITE
  // ========================================

  document.addEventListener(
    "DOMContentLoaded",
    () => {

      applyTheme();

      document.querySelectorAll(
        "[data-theme-toggle]"
      ).forEach(button => {

        button.hidden = false;

        button.addEventListener(
          "click",
          toggleTheme
        );

      });

      // Navigation works on every page.

      loadScript("navigation.js");

      // These features are homepage-only.

      if (document.querySelector(".scene")) {

        loadScript("previews.js");

        loadScript("terminal.js");

      }

    }
  );

})();

// END OF THEME.JS
