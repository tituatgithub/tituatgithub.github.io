(() => {

  // ==========================================
  // MUFFIN — PORTFOLIO COMPANION
  // ==========================================

  if (window.Muffin) return;

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // ==========================================
  // ELEMENT REFERENCES
  // ==========================================

  const companion =
    document.getElementById("travel-cat");

  const restore =
    document.getElementById("cat-restore");

  const originalCat =
    document.querySelector(".scene .cat");

  const petButton =
    companion?.querySelector(".pet");

  const pawButton =
    companion?.querySelector(".paw-menu");

  const menu =
    companion?.querySelector(".cat-menu");

  // ==========================================
  // GIVE MUFFIN A NAME
  // ==========================================

  if (restore) {

    restore.textContent = "🐾 Show Muffin";

    restore.title = "Bring Muffin back";

    restore.setAttribute(
      "aria-label",
      "Show Muffin"
    );

  }

  if (originalCat) {

    originalCat.title = "Pet Muffin!";

    originalCat.setAttribute(
      "aria-label",
      "Pet Muffin"
    );

  }

  if (petButton) {

    petButton.title = "Pet Muffin!";

    petButton.setAttribute(
      "aria-label",
      "Pet Muffin"
    );

  }

  if (pawButton) {

    pawButton.title = "Muffin's controls";

    pawButton.setAttribute(
      "aria-label",
      "Muffin's controls"
    );

  }

  // ==========================================
  // RENAME MENU OPTIONS
  // ==========================================

  const menuLabels = {

    treat: "🐟 Feed Muffin",

    left: "← Sit on left",

    right: "→ Sit on right",

    follow: "🐾 Follow me",

    hide: "☾ Hide Muffin"

  };

  if (menu) {

    menu.querySelectorAll(
      "[data-action]"
    ).forEach(button => {

      const action = button.dataset.action;

      if (menuLabels[action]) {

        button.textContent =
          menuLabels[action];

      }

    });

  }

  // ==========================================
  // CORRECT READING TIME
  // ==========================================

  const article =
    document.querySelector(".project-article");

  if (article) {

    const header =
      article.querySelector("header");

    const existingTime =
      article.querySelector(
        ".minutes, .reading-time"
      );

    if (header && !existingTime) {

      const text = article.innerText.trim();

      const words = text
        ? text.split(/\s+/).length
        : 0;

      const minutes = Math.max(

        1,

        Math.ceil(words / 210)

      );

      const readingTime =
        document.createElement("p");

      readingTime.className = "minutes";

      readingTime.textContent =
        minutes + " min read";

      readingTime.style.fontSize = ".88rem";

      readingTime.style.marginTop = ".8rem";

      readingTime.style.color =
        "var(--accent)";

      header.insertAdjacentElement(

        "afterend",

        readingTime

      );

    }

  }

  // ==========================================
  // MUFFIN STATISTICS
  // ==========================================

  function readNumber(key) {

    try {

      return Number(
        sessionStorage.getItem(key)
      ) || 0;

    } catch {

      return 0;

    }

  }

  let pets = readNumber("muffin-pets");

  let treats = readNumber("muffin-treats");

  function saveStats() {

    try {

      sessionStorage.setItem(
        "muffin-pets",
        String(pets)
      );

      sessionStorage.setItem(
        "muffin-treats",
        String(treats)
      );

    } catch {}

  }

  function recordPet() {

    pets++;

    saveStats();

  }

  function recordTreat() {

    treats++;

    saveStats();

  }

  originalCat?.addEventListener(
    "click",
    recordPet
  );

  petButton?.addEventListener(
    "click",
    recordPet
  );

  const treatButton = menu?.querySelector(
    '[data-action="treat"]'
  );

  treatButton?.addEventListener(
    "click",
    recordTreat
  );

  // ==========================================
  // MUFFIN SPEECH BUBBLE
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `

    .muffin-message {

      position: fixed;

      z-index: 8;

      max-width: min(220px, 80vw);

      padding: 9px 14px;

      background: var(--paper);

      color: var(--ink);

      border: 1px solid var(--line);

      border-radius: 12px;

      box-shadow: 0 6px 25px #17112722;

      font: 500 .85rem/1.5 system-ui;

      pointer-events: none;

      user-select: none;

      -webkit-user-select: none;

      animation: muffinMessage .25s ease-out;

    }

    @keyframes muffinMessage {

      from {

        opacity: 0;

        transform: translateY(8px) scale(.95);

      }

      to {

        opacity: 1;

        transform: translateY(0) scale(1);

      }

    }

    .muffin-message[hidden] {

      display: none !important;

    }

    #travel-cat .cat-menu {

      width: min(190px, 85vw);

    }

    @media(prefers-reduced-motion: reduce) {

      .muffin-message {

        animation: none;

      }

    }

  `;

  document.head.append(style);

  const bubble = document.createElement("div");

  bubble.className = "muffin-message";

  bubble.hidden = true;

  bubble.setAttribute("role", "status");

  document.body.append(bubble);

  let bubbleTimer;

  function visibleCat() {

    if (
      companion &&
      !companion.hidden
    ) {

      return companion;

    }

    if (originalCat) {

      const bounds =
        originalCat.getBoundingClientRect();

      if (

        bounds.bottom > 0 &&

        bounds.top < innerHeight

      ) {

        return originalCat;

      }

    }

    return null;

  }

  function say(message) {

    const cat = visibleCat();

    if (!cat) return;

    clearTimeout(bubbleTimer);

    bubble.textContent = message;

    bubble.hidden = false;

    const bounds =
      cat.getBoundingClientRect();

    const bubbleWidth =
      bubble.offsetWidth;

    const bubbleHeight =
      bubble.offsetHeight;

    const left = Math.max(

      10,

      Math.min(

        innerWidth - bubbleWidth - 10,

        bounds.left +
        bounds.width / 2 -
        bubbleWidth / 2

      )

    );

    const top = Math.max(

      10,

      bounds.top -
      bubbleHeight -
      35

    );

    bubble.style.left = left + "px";

    bubble.style.top = top + "px";

    bubbleTimer = setTimeout(() => {

      bubble.hidden = true;

    }, 2400);

  }

  // ==========================================
  // OCCASIONAL PETTING REACTIONS
  // ==========================================

  const reactions = [

    "Mrrrp! ♥",

    "More pets, please.",

    "I'm supervising.",

    "Have you read our papers?",

    "One more pet.",

    "I deserve co-authorship.",

    "My experiments need more fish.",

    "Currently reviewing your kindness."

  ];

  function randomReaction() {

    if (pets > 0 && pets % 5 === 0) {

      const index = Math.floor(

        Math.random() * reactions.length

      );

      say(reactions[index]);

    }

  }

  petButton?.addEventListener(
    "click",
    randomReaction
  );

  originalCat?.addEventListener(
    "click",
    randomReaction
  );

  // Remove speech bubble when scrolling.

  window.addEventListener(

    "scroll",

    () => {

      bubble.hidden = true;

    },

    {
      passive: true
    }

  );

  // ==========================================
  // ARTICLE COMPLETION CELEBRATION
  // ==========================================

  if (article && companion) {

    let celebrated = false;

    window.addEventListener(

      "scroll",

      () => {

        if (
          celebrated ||
          companion.hidden ||
          window.scrollY < 100
        ) return;

        const bounds =
          article.getBoundingClientRect();

        if (bounds.bottom <= innerHeight + 15) {

          celebrated = true;

          if (!reduced.matches) {

            petButton?.animate(

              [

                {
                  transform: "translateY(0)"
                },

                {
                  transform: "translateY(-17px)"
                },

                {
                  transform: "translateY(0)"
                },

                {
                  transform: "translateY(-8px)"
                },

                {
                  transform: "translateY(0)"
                }

              ],

              {
                duration: 650,
                easing: "ease-out"
              }

            );

          }

          setTimeout(() => {

            say("Paper reviewed. Approved by Muffin. ✓");

          }, 450);

        }

      },

      {
        passive: true
      }

    );

  }

  // ==========================================
  // TERMINAL INTEGRATION
  // ==========================================

  function menuAction(action) {

    const button = menu?.querySelector(

      '[data-action="' + action + '"]'

    );

    if (!button) return false;

    button.click();

    return true;

  }

  function showMuffin() {

    if (restore && !restore.hidden) {

      restore.click();

      return "Muffin is back!";

    }

    return "Muffin is already here.";

  }

  function hideMuffin() {

    if (menuAction("hide")) {

      return "Muffin has gone for a nap.";

    }

    return "Muffin is unavailable.";

  }

  function petMuffin() {

    if (
      companion &&
      !companion.hidden &&
      petButton
    ) {

      petButton.click();

      return "Muffin is happy! ♥";

    }

    if (visibleCat() === originalCat && originalCat) {

      originalCat.click();

      return "Muffin is happy! ♥";

    }

    return "Use show-muffin to bring Muffin back.";

  }

  function feedMuffin() {

    if (restore && !restore.hidden) {

      restore.click();

    }

    if (companion && !companion.hidden) {

      if (menuAction("treat")) {

        return "Muffin is chasing a fish!";

      }

    }

    // At the homepage landscape, reward
    // the original illustrated Muffin.

    if (visibleCat() === originalCat && originalCat) {

      recordTreat();

      say("🐟 Delicious! Thank you.");

      return "Muffin enjoyed the fish!";

    }

    return "Scroll down to feed Muffin.";

  }

  function getStatus() {

    if (restore && !restore.hidden) {

      return "Taking a break";

    }

    if (companion?.classList.contains("sleep")) {

      return "Sleeping";

    }

    if (companion?.classList.contains("eating")) {

      return "Eating a fish";

    }

    if (companion?.classList.contains("run")) {

      return "Running";

    }

    if (companion?.classList.contains("walk")) {

      return "Walking";

    }

    return "Supervising Divyansh";

  }

  // Public interface for the portfolio terminal.

  window.Muffin = {

    pet: petMuffin,

    feed: feedMuffin,

    show: showMuffin,

    hide: hideMuffin,

    say,

    status: getStatus,

    stats() {

      return {

        pets,

        treats,

        status: getStatus()

      };

    }

  };

})();

// END OF MUFFIN.JS
