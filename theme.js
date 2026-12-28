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

  const systemTheme = matchMedia(
    "(prefers-color-scheme: dark)"
  );

  let preferredTheme;

  try {

    preferredTheme =
      localStorage.getItem(storageKey);

  } catch {}

  // ==========================================
  // DETERMINE THEME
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

  applyTheme();

  systemTheme.addEventListener(
    "change",
    applyTheme
  );

  // ==========================================
  // ANIMATION STYLESHEET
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
  // SWITCH THEME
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
  // SCRIPT LOADER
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

      document.querySelectorAll(

        "[data-theme-toggle]"

      ).forEach(button => {

        button.hidden = false;

        button.addEventListener(

          "click",

          toggleTheme

        );

      });

      // Available across every page

      loadScript("navigation.js");

      loadScript("companion.js");

      // Homepage interactions

      if (document.querySelector(".scene")) {

        loadScript("previews.js");

        loadScript("terminal.js");

        loadScript("meteors.js");

      }

    }

  );

})();

// END OF THEME.JS
