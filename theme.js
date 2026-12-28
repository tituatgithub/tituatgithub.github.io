(() => {

  // ==========================================
  // DIVYANSH PATHAK — SHARED WEBSITE LOADER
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
  // STYLESHEET LOADER
  // ==========================================

  function loadCSS(filename) {

    const url = new URL(
      filename,
      base
    ).href;

    const existing = Array.from(

      document.querySelectorAll(
        'link[rel="stylesheet"]'
      )

    ).some(link => link.href === url);

    if (existing) return;

    const stylesheet =
      document.createElement("link");

    stylesheet.rel = "stylesheet";

    stylesheet.href = url;

    document.head.append(stylesheet);

  }

  loadCSS("animations.css");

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
  // SCRIPT LOADER
  // ==========================================

  function loadScript(filename, fallback) {

    const url = new URL(

      filename,

      base

    ).href;

    const existing = Array.from(

      document.scripts

    ).some(script => script.src === url);

    if (existing) return;

    const script =
      document.createElement("script");

    script.src = url;

    script.async = false;

    if (fallback) {

      script.addEventListener(

        "error",

        fallback,

        {
          once: true
        }

      );

    }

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

      // ======================================
      // SHARED NAVIGATION
      // ======================================

      loadScript("navigation.js");

      // ======================================
      // TRAVELLING COMPANION
      // ======================================

      loadScript("companion.js");

      // ======================================
      // RESEARCH SHOWCASE
      // ======================================

      const homepage = Boolean(

        document.querySelector(".scene")

      );

      const hasShowcase = Boolean(

        document.querySelector(

          ".gallery, .journey, " +

          "[data-art], [data-demo], " +

          "[data-search]"

        )

      );

      const article = Boolean(

        document.querySelector(
          ".project-article"
        )

      );

      if (hasShowcase || article) {

        loadCSS("showcase.css");

        loadScript(

          "showcase.js",

          () => {

            if (homepage) {

              loadScript("previews.js");

            }

          }

        );

      } else if (homepage) {

        loadScript("previews.js");

      }

      // ======================================
      // MUFFIN PERSONALITY AND STATISTICS
      // ======================================

      loadScript("muffin.js");

      // ======================================
      // HOMEPAGE INTERACTIONS
      // ======================================

      if (homepage) {

        loadScript("terminal.js");

        loadScript("meteors.js");

      }

    }

  );

})();

// END OF THEME.JS
