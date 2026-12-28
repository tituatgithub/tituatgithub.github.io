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
  // LOAD STYLESHEETS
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

  loadCSS("showcase.css");

  // ==========================================
  // VISUAL FIXES
  // ==========================================

  const fixes = document.createElement("style");

  fixes.textContent = `

    /* ========================================
       REMOVE THE RECTANGULAR CAT PATCH
    ======================================== */

    .scene img.water,
    .scene .kitty {
      display: none !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }

    /* Keep the original illustrated cat */

    .scene .cat {
      background: transparent !important;

      border: none !important;

      box-shadow: none !important;

      user-select: none;

      -webkit-user-select: none;

      -webkit-tap-highlight-color: transparent;

      touch-action: manipulation;
    }

    .scene .cat:focus-visible {
      outline: 2px dashed #ffdcaa;
      outline-offset: 3px;
    }

    .scene .cat span {

      pointer-events: none;

      user-select: none;

      -webkit-user-select: none;

      color: #ff5579;

      text-shadow:
        0 1px 3px #53152d,
        0 0 9px #fff7;

    }

    /* Publication and project covers */

    .cover-link {
      display: block;

      position: relative;

      cursor: pointer;

      text-decoration: none;

      overflow: hidden;

      border-radius: .85rem;
    }

    .cover-link:hover {
      text-decoration: none;
    }

    .cover-link svg {
      transition:
        transform .4s ease,
        filter .4s ease;
    }

    .cover-link:hover svg,
    .cover-link:focus-visible svg {
      transform: scale(1.045);

      filter: brightness(1.12);
    }

    .cover-link::after {

      content: "↗";

      position: absolute;

      right: 12px;

      top: 12px;

      display: grid;

      place-items: center;

      width: 30px;

      height: 30px;

      border-radius: 50%;

      background: #17142cb5;

      color: #fff;

      font-size: 17px;

      opacity: 0;

      transform: translate(-4px, 4px);

      transition:
        opacity .25s ease,
        transform .25s ease;

      pointer-events: none;
    }

    .cover-link:hover::after,
    .cover-link:focus-visible::after {

      opacity: 1;

      transform: translate(0, 0);

    }

    .gallery .entry > .cover-link {

      margin: 0;

      border-radius: 0;

    }

    .gallery .cover-link .plate {

      margin: 0;

      border-radius: 0;

    }

    .paper h3 a,
    .gallery h3 a {

      transition: color .2s ease;

    }

    .paper h3 a:hover,
    .gallery h3 a:hover {

      color: var(--accent);

    }

    /* Extra petting sparkles */

    .muffin-spark {

      position: absolute;

      z-index: 3;

      color: #ffe39d;

      pointer-events: none;

      font-size: 15px;

      text-shadow:
        0 0 7px #f5ae54;

      user-select: none;

    }

    [data-theme=dark] .muffin-spark {

      color: #eed8ff;

      text-shadow:
        0 0 9px #b986ff;

    }

    @media(prefers-reduced-motion:reduce) {

      .cover-link svg,
      .cover-link::after {

        transition: none;

      }

      .muffin-spark {

        display: none;

      }

    }

  `;

  document.head.append(fixes);

  // ==========================================
  // FAVICON
  // ==========================================

  const favicon =

    document.querySelector(
      'link[rel="icon"]'
    ) ||

    document.createElement("link");

  favicon.rel = "icon";

  favicon.type = "image/svg+xml";

  function updateFavicon() {

    const file = document.hidden

      ? "assets/sleep.svg"

      : "assets/favicon.svg";

    favicon.href =
      new URL(file, base).href;

  }

  updateFavicon();

  document.head.append(favicon);

  document.addEventListener(
    "visibilitychange",
    updateFavicon
  );

  // ==========================================
  // SCRIPT LOADER
  // ==========================================

  function loadScript(filename) {

    const url = new URL(
      filename,
      base
    );

    // New terminal version

    if (filename === "terminal.js") {

      url.searchParams.set("v", "3");

    }

    const existing = Array.from(

      document.scripts

    ).some(script => {

      if (!script.src) return false;

      return new URL(script.src).pathname
        === url.pathname;

    });

    if (existing) return;

    const script =
      document.createElement("script");

    script.src = url.href;

    script.async = false;

    script.addEventListener(
      "error",
      () => {

        console.warn(
          "Could not load:",
          filename
        );

      }
    );

    document.head.append(script);

  }

  // ==========================================
  // FIX HOMEPAGE NAVIGATION
  // ==========================================

  function fixNavigation() {

    document.querySelectorAll(
      "a[href]"
    ).forEach(link => {

      const url = new URL(
        link.href,
        location.href
      );

      if (
        url.origin !== location.origin
      ) return;

      // Always use the canonical homepage.

      if (url.pathname === "/index.html") {

        link.setAttribute(

          "href",

          "/" + url.search + url.hash

        );

      }

    });

  }

  // ==========================================
  // CLICKABLE PUBLICATION AND PROJECT COVERS
  // ==========================================

  function activateCovers() {

    document.querySelectorAll(

      ".paper, .gallery .entry"

    ).forEach(entry => {

      const plate =
        entry.querySelector(".plate");

      const titleLink =
        entry.querySelector("h3 a");

      if (!plate || !titleLink) return;

      if (plate.closest("a")) return;

      const cover =
        document.createElement("a");

      cover.className = "cover-link";

      cover.href = titleLink.href;

      cover.setAttribute(

        "aria-label",

        "Open " +
        titleLink.textContent.trim()

      );

      plate.before(cover);

      cover.append(plate);

    });

  }

  // ==========================================
  // FALLBACK FOR OLDER HOMEPAGE MARKUP
  // ==========================================

  function fixPublications() {

    const publications =

      document.querySelectorAll(

        "#publications .entry"

      );

    const pages = [

      "/publications/indicklar.html",

      "/publications/neither-here-nor-there.html"

    ];

    publications.forEach((entry, index) => {

      const heading =
        entry.querySelector("h3");

      if (!heading || !pages[index]) return;

      if (!heading.querySelector("a")) {

        const link =
          document.createElement("a");

        link.href = pages[index];

        link.textContent =
          heading.textContent.trim();

        heading.replaceChildren(link);

      }

      const links =
        entry.querySelector(".links");

      const existing = entry.querySelector(

        ".read-link, .read, .open-research"

      );

      if (links && !existing) {

        const explore =
          document.createElement("a");

        explore.className = "open-research";

        explore.href = pages[index];

        explore.textContent =
          "Explore the research →";

        links.prepend(explore);

      }

    });

  }

  // ==========================================
  // ORIGINAL MUFFIN PETTING SPARKLES
  // ==========================================

  function addMuffinSparkles() {

    const cat = document.querySelector(
      ".scene .cat"
    );

    const scene = document.querySelector(
      ".scene"
    );

    if (!cat || !scene) return;

    const reduced = matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    cat.addEventListener("click", () => {

      if (reduced.matches) return;

      const catBounds =
        cat.getBoundingClientRect();

      const sceneBounds =
        scene.getBoundingClientRect();

      const x =

        catBounds.left -

        sceneBounds.left +

        catBounds.width / 2;

      const y =

        catBounds.top -

        sceneBounds.top +

        catBounds.height * .25;

      // Limit particles during rapid clicking.

      if (

        scene.querySelectorAll(
          ".muffin-spark"
        ).length >= 12

      ) return;

      for (let i = 0; i < 4; i++) {

        const spark =
          document.createElement("span");

        spark.className = "muffin-spark";

        spark.textContent =
          i % 2 ? "✦" : "✧";

        spark.setAttribute(
          "aria-hidden",
          "true"
        );

        spark.style.left = x + "px";

        spark.style.top = y + "px";

        scene.append(spark);

        const dx =

          (i % 2 ? 1 : -1) *

          (15 + Math.random() * 30);

        const dy =
          -(18 + Math.random() * 35);

        const animation = spark.animate(

          [

            {

              opacity: 0,

              transform:
                "translate(0,0) scale(.3)"

            },

            {

              opacity: 1,

              offset: .3

            },

            {

              opacity: 0,

              transform:
                "translate(" +
                dx + "px," +
                dy + "px) scale(1.2)"

            }

          ],

          {

            duration:
              650 + Math.random() * 350,

            easing: "ease-out"

          }

        );

        animation.onfinish = () => {

          spark.remove();

        };

        animation.oncancel = () => {

          spark.remove();

        };

      }

    });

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

      fixNavigation();

      fixPublications();

      activateCovers();

      addMuffinSparkles();

      // Shared scripts

      loadScript("navigation.js");

      loadScript("companion.js");

      loadScript("showcase.js");

      loadScript("muffin.js");

      // Homepage scripts

      if (document.querySelector(".scene")) {

        loadScript("terminal.js");

        loadScript("meteors.js");

      }
      
      loadScript("lakeside.js");

    }

  );

})();

// END OF THEME.JS
