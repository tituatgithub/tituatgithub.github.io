(() => {

  const scene =
    document.querySelector(".scene");

  if (!scene) return;

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // ========================================
  // PROFILE PHOTOGRAPH
  // ========================================

  const photo =
    document.querySelector(".portrait img");

  if (photo) {

    function showPhoto() {

      if (photo.naturalWidth) {

        photo.parentElement.hidden = false;

      }

    }

    photo.addEventListener(
      "load",
      showPhoto
    );

    if (photo.complete) {

      showPhoto();

    }

  }

  // ========================================
  // ENGLISH AND HINDI NAME
  // ========================================

  const name =
    document.querySelector("#name");

  if (name) {

    name.innerHTML = `

      <button
        type="button"
        class="nameSwap"
        aria-label="Divyansh Pathak"
        title="Switch script">

        <span>Divyansh Pathak</span>

        <span lang="hi">
          दिव्यांश पाठक
        </span>

      </button>

    `;

    const swap =
      name.querySelector(".nameSwap");

    swap.addEventListener(
      "click",
      () => {

        swap.classList.toggle("hindi");

      }
    );

    swap.addEventListener(
      "pointerenter",
      event => {

        if (event.pointerType === "mouse") {

          swap.classList.add("hindi");

        }

      }
    );

    swap.addEventListener(
      "pointerleave",
      event => {

        if (event.pointerType === "mouse") {

          swap.classList.remove("hindi");

        }

      }
    );

  }

  // ========================================
  // ACL ANTHOLOGY PROFILE
  // ========================================

  const profiles =
    document.querySelector(".profiles");

  if (
    profiles &&
    !profiles.querySelector(
      'a[href*="aclanthology.org/people/"]'
    )
  ) {

    const scholar =
      profiles.querySelector("a");

    const anthology =
      document.createElement("a");

    anthology.href =
      "https://aclanthology.org/people/divyansh-pathak/";

    anthology.textContent =
      "ACL Anthology";

    scholar.after(anthology);

  }

  // ========================================
  // INTERACTIVE DESK ELEMENTS
  // ========================================

  scene.insertAdjacentHTML(
    "beforeend",
    `

      <a
        class="object upper"
        href="#publications"
        aria-label="Publications">
      </a>

      <a
        class="object lower"
        href="#projects"
        aria-label="Projects">
      </a>

      <a
        class="object mug"
        href="#contact"
        aria-label="Contact">
      </a>

      <button
        type="button"
        class="object laptop"
        aria-label="Open terminal">
      </button>

      <i
        class="steam"
        aria-hidden="true">
        ∿
      </i>

      <i
        class="secret"
        aria-hidden="true">
        ✧ द ✧
      </i>

    `
  );

  // ========================================
  // INTERACTIVE CAT
  // ========================================

  const cat =
    scene.querySelector(".cat");

  const heart =
    cat.querySelector("span");

  cat.hidden = false;

  // Prevent accidental selection while petting.
  
  cat.addEventListener("mousedown", event => {
    if (event.button === 0 && event.detail > 1) {
      event.preventDefault();
    }
  });
  
  cat.addEventListener("selectstart", event => {
    event.preventDefault();
  });
  
  cat.addEventListener("dragstart", event => {
    event.preventDefault();
  });

  let count = 0;

  let resetTimer;

  let fadeTimer;

  let pulse;

  function createCat() {

    // Cover the original painted head
    // using a nearby section of the lake.

    scene.querySelectorAll(
      ":scope > img"
    ).forEach(image => {

      const copy = image.cloneNode();

      copy.classList.add("water");

      copy.alt = "";

      scene.append(copy);

    });

    // Add the independently animated head.

    scene.insertAdjacentHTML(

      "beforeend",

      `

        <svg
          class="kitty"
          viewBox="0 0 120 120"
          preserveAspectRatio="none"
          aria-hidden="true">

          <path
            d="M30 107Q57 35 89 107Q60 94 30 107"
            fill="currentColor">
          </path>

          <use
            class="head"
            href="./assets/cat.svg#head">
          </use>

          <use
            class="paw"
            href="./assets/cat.svg#paw">
          </use>

        </svg>

      `

    );

  }

  function petCat() {

    if (!count) {

      createCat();

    }

    const pose = count % 4;

    count++;

    const head =
      scene.querySelector(".head");

    const paw =
      scene.querySelector(".paw");

    const poses = [

      "rotate(-17deg)",

      "translateY(-8px) rotate(12deg)",

      "translateY(9px)",

      "rotate(9deg)"

    ];

    head.style.transform = poses[pose];

    paw.style.display =
      pose === 3 ? "" : "none";

    clearTimeout(resetTimer);

    clearTimeout(fadeTimer);

    pulse?.cancel();

    // ======================================
    // GROWING HEART
    // ======================================

    const heartSize =
      Math.min(48, 12 + count * 6);

    heart.style.fontSize =
      heartSize + "px";

    heart.style.opacity = 1;

    if (!reduced.matches) {

      pulse = heart.animate(

        [

          {
            opacity: 1,
            transform:
              "translate(-50%,20%) scale(.5)"
          },

          {
            opacity: 1,
            transform:
              "translate(-50%,-10%) scale(1.08)",
            offset: .25
          },

          {
            opacity: 0,
            transform:
              "translate(-50%,-60%) scale(1)"
          }

        ],

        {
          duration: 1100,
          fill: "forwards"
        }

      );

    }

    fadeTimer = setTimeout(() => {

      heart.style.opacity = 0;

    }, 1100);

    // Return to the original cat after
    // four seconds without interaction.

    resetTimer = setTimeout(() => {

      scene.querySelectorAll(
        ".water, .kitty"
      ).forEach(element => {

        element.remove();

      });

      count = 0;

    }, 4000);

  }

  cat.addEventListener(
    "click",
    petCat
  );

  // ========================================
  // BACKGROUND ELEMENT GENERATOR
  // ========================================

  function createElement(className, x, y) {

    const element =
      document.createElement("i");

    element.className = className;

    element.setAttribute(
      "aria-hidden",
      "true"
    );

    element.style.left = x + "%";

    element.style.top = y + "%";

    scene.append(element);

    return element;

  }

  // ========================================
  // NIGHT SKY STARS
  // ========================================

  for (let i = 0; i < 20; i++) {

    const star = createElement(

      "star",

      41 + Math.random() * 44,

      3 + Math.random() * 25

    );

    star.style.animationDelay =
      -Math.random() * 4 + "s";

    const size =
      1 + Math.random() * 2;

    star.style.width = size + "px";

    star.style.height = size + "px";

  }

  // ========================================
  // FIREFLIES NEAR THE FLOWERS
  // ========================================

  for (let i = 0; i < 6; i++) {

    const firefly = createElement(

      "fly",

      51 + Math.random() * 9,

      57 + Math.random() * 16

    );

    firefly.style.animationDelay =
      -Math.random() * 4 + "s";

  }

  // ========================================
  // METEOR SYSTEM
  // ========================================

  const MAX_METEORS = 5;

  function launchMeteor(x, y, bounds) {

    if (reduced.matches) return;

    const activeMeteors =
      scene.querySelectorAll(".meteor").length;

    if (activeMeteors >= MAX_METEORS) {

      return;

    }

    const meteor =
      createElement("meteor", x, y);

    const direction =
      x > 69 ? -1 : 1;

    const distance =
      Math.min(170, bounds.width * .17);

    const dx =
      direction *
      distance *
      (.7 + Math.random() * .3);

    const dy = Math.max(

      8,

      Math.min(
        bounds.height * (39 - y) / 100,
        40 + Math.random() * 50
      )

    );

    const angle =
      Math.atan2(dy, dx);

    const rotation =
      "rotate(" + angle + "rad)";

    const duration =
      950 + Math.random() * 500;

    const animation = meteor.animate(

      [

        {
          transform:
            rotation + " scaleX(.08)",

          opacity: 1
        },

        {
          transform:
            "translate(" +
            dx +
            "px," +
            dy +
            "px) " +
            rotation,

          opacity: 0
        }

      ],

      {
        duration: duration,
        easing: "ease-out"
      }

    );

    animation.onfinish = () => {

      meteor.remove();

    };

    animation.oncancel = () => {

      meteor.remove();

    };

    // ======================================
    // FIVE METEOR EASTER EGG
    // ======================================

    if (activeMeteors === 4) {

      const secret =
        scene.querySelector(".secret");

      secret.getAnimations().forEach(
        animation => animation.cancel()
      );

      secret.animate(

        [

          {
            opacity: 0,
            transform: "scale(.7)"
          },

          {
            opacity: 1,
            transform: "scale(1.1)"
          },

          {
            opacity: 0,
            transform: "scale(1)"
          }

        ],

        {
          duration: 1900,
          easing: "ease-in-out"
        }

      );

    }

  }

  // ========================================
  // INTERACTIVE LAKE
  // ========================================

  let lastRipple = -Infinity;

  function createRipple(x, y) {

    const ring =
      createElement("ripple", x, y);

    setTimeout(() => {

      ring.remove();

    }, 1000);

  }

  // ========================================
  // DETECT SKY AND LAKE INTERACTIONS
  // ========================================

  function interact(event) {

    if (event.target !== scene) return;

    const bounds =
      scene.getBoundingClientRect();

    const x =
      100 *
      (event.clientX - bounds.left) /
      bounds.width;

    const y =
      100 *
      (event.clientY - bounds.top) /
      bounds.height;

    // Sky region

    const sky =
      x >= 0 &&
      y >= 0 &&
      x < 86 &&
      y < (x < 56 ? 38 : 31);

    scene.style.cursor =
      sky && !reduced.matches
        ? "crosshair"
        : "";

    if (sky && event.type === "click") {

      launchMeteor(x, y, bounds);

      return;

    }

    // Lake region

    if (reduced.matches) return;

    if (

      event.type === "pointermove" &&

      (

        event.pointerType !== "mouse" ||

        event.timeStamp - lastRipple < 220

      )

    ) {

      return;

    }

    // Exclude buildings, flowers,
    // cat, laptop and coffee mug.

    if (

      y < 54 ||
      y > 72 ||
      x < 44 ||
      x > 81 ||

      (x < 61 && y > 63) ||

      (x > 63 && x < 69 && y > 56) ||

      (x > 74 && y > 67) ||

      (x > 79 && y > 59)

    ) {

      return;

    }

    lastRipple = event.timeStamp;

    createRipple(x, y);

  }

  scene.addEventListener(
    "pointermove",
    interact
  );

  scene.addEventListener(
    "click",
    interact
  );

})();

// END OF HERO.JS
