(() => {

  // ========================================
  // NAVIGATION ELEMENTS
  // ========================================

  const header = document.querySelector(".site-header");

  if (!header) return;

  const links = [
    ...header.querySelectorAll("nav a")
  ];

  const sections = [
    ...document.querySelectorAll("main > section[id]")
  ];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // ========================================
  // READING PROGRESS
  // ========================================

  const bar = document.createElement("div");

  bar.className = "progress";

  bar.setAttribute("aria-hidden", "true");

  header.append(bar);

  function updateNavigation() {

    const end =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const fraction = end > 0
      ? Math.min(
          1,
          Math.max(0, window.scrollY / end)
        )
      : 0;

    bar.style.transform =
      "scaleX(" + fraction + ")";

    header.classList.toggle(
      "floating",
      window.scrollY > 25
    );

    // ======================================
    // CURRENT SECTION
    // ======================================

    let activeSection = "";

    for (const section of sections) {

      const position =
        section.getBoundingClientRect().top;

      if (position < header.offsetHeight + 85) {
        activeSection = section.id;
      }

    }

    if (fraction > .998 && sections.length) {
      activeSection = "contact";
    }

    links.forEach(link => {

      if (
        activeSection &&
        link.hash === "#" + activeSection
      ) {

        link.setAttribute(
          "aria-current",
          "location"
        );

      } else {

        link.removeAttribute("aria-current");

      }

    });

  }

  // ========================================
  // OPTIMIZED SCROLL LISTENER
  // ========================================

  let ticking = false;

  function scheduleUpdate() {

    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {

      updateNavigation();

      ticking = false;

    });

  }

  window.addEventListener(
    "scroll",
    scheduleUpdate,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    scheduleUpdate
  );

  window.addEventListener(
    "pageshow",
    scheduleUpdate
  );

  window.addEventListener(
    "load",
    scheduleUpdate
  );

  updateNavigation();

  // ========================================
  // SECTION ENTRANCE ANIMATIONS
  // ========================================

  if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
  ) {

    const observer = new IntersectionObserver(
      entries => {

        for (const entry of entries) {

          if (!entry.isIntersecting) continue;

          entry.target.animate(

            [
              {
                opacity: .25,
                transform: "translateY(14px)"
              },

              {
                opacity: 1,
                transform: "translateY(0)"
              }
            ],

            {
              duration: 350,
              easing: "ease-out"
            }

          );

          observer.unobserve(entry.target);

        }

      },

      {
        threshold: 0
      }

    );

    document.querySelectorAll(
      ".entry, .project-article section"
    ).forEach(element => {

      if (
        element.getBoundingClientRect().top >
        window.innerHeight
      ) {

        observer.observe(element);

      }

    });

  }

  // ========================================
  // SHARED ARTICLE TITLE TRANSITIONS
  // ========================================

  function assignTransition(element, path) {

    const slug = path
      .split("/")
      .pop()
      .split(".")[0];

    element.style.viewTransitionName =
      "post-" + slug;

  }

  document.querySelectorAll(
    ".entry h3 a"
  ).forEach(link => {

    assignTransition(
      link.parentElement,
      link.pathname
    );

  });

  const articleTitle =
    document.querySelector(".project-article h1");

  if (articleTitle) {

    assignTransition(
      articleTitle,
      location.pathname
    );

  }

  // ========================================
  // TAB VISIBILITY
  // ========================================

  function updateVisibility() {

    document.documentElement.classList.toggle(
      "page-hidden",
      document.hidden
    );

  }

  document.addEventListener(
    "visibilitychange",
    updateVisibility
  );

  updateVisibility();

})();

// END OF NAVIGATION.JS
