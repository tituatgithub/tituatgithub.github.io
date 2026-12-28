(() => {

  // ==========================================
  // DIVYANSH'S TRAVELLING CAT
  // ==========================================

  const key = "hide-travel-cat";

  try {
    if (sessionStorage.getItem(key)) return;
  } catch {}

  if (document.getElementById("travel-cat")) return;

  const hero = document.querySelector(".hero");

  const header = document.querySelector(".site-header");

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // ==========================================
  // CREATE COMPANION
  // ==========================================

  const box = document.createElement("div");

  box.id = "travel-cat";

  box.hidden = true;

  box.innerHTML = `

    <style>

      /* ======================================
         COMPANION POSITION
      ====================================== */

      #travel-cat {
        position: fixed;
        z-index: 4;

        right: 12px;

        bottom: calc(
          10px + env(safe-area-inset-bottom, 0px)
        );

        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        -webkit-tap-highlight-color: transparent;

        transition: right .25s linear;
      }

      body:has(.edit-tools:not([hidden]))
      #travel-cat {
        bottom: 5rem;
      }

      #travel-cat button {
        display: block;

        padding: 0;
        border: 0;

        background: none;

        color: var(--ink);

        cursor: pointer;

        touch-action: manipulation;
      }

      #travel-cat .pet {
        width: 68px;
        height: 54px;
      }

      /* ======================================
         DISMISS BUTTON
      ====================================== */

      #travel-cat .hide {
        position: absolute;

        right: -5px;
        top: -23px;

        width: 26px;
        height: 26px;

        border-radius: 50%;

        background: var(--paper);

        border: 1px solid var(--line);

        font: 16px system-ui;

        opacity: .65;

        transition: opacity .2s;
      }

      #travel-cat .hide:hover,
      #travel-cat .hide:focus-visible {
        opacity: 1;
      }

      /* ======================================
         CAT ARTWORK
      ====================================== */

      #travel-cat svg {
        width: 100%;
        height: 100%;

        overflow: visible;

        pointer-events: none;
      }

      #travel-cat .fur {
        fill: #302640;

        stroke: #ffd39a;

        stroke-width: .7;
      }

      [data-theme=dark] #travel-cat .fur {
        fill: #292039;

        stroke: #e9b6ff;
      }

      /* ======================================
         TAIL MOVEMENT
      ====================================== */

      #travel-cat .tail {
        transform-origin: 12px 20px;

        animation:
          tcTail 2s ease-in-out infinite alternate;
      }

      @keyframes tcTail {

        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(24deg);
        }

      }

      /* ======================================
         BODY MOVEMENT
      ====================================== */

      #travel-cat .body {
        transform-origin: 24px 28px;

        transition: transform .3s;
      }

      /* ======================================
         WALKING AND RUNNING
      ====================================== */

      #travel-cat.walk .leg {
        animation:
          tcStep .32s infinite alternate;
      }

      #travel-cat.run .leg {
        animation-duration: .13s;
      }

      #travel-cat.walk .other {
        animation-direction: alternate-reverse;
      }

      @keyframes tcStep {

        from {
          transform: translate(0, 0);
        }

        to {
          transform: translate(3px, -3px);
        }

      }

      /* ======================================
         SLEEPING CAT
      ====================================== */

      #travel-cat.sleep .body {
        transform: scaleY(.68);
      }

      #travel-cat.sleep .eyes {
        transform: translateY(14px) scaleY(.13);
      }

      #travel-cat.sleep .tail {
        animation: none;

        transform: rotate(-40deg);
      }

      #travel-cat.sleep .pet::before {
        content: "Zzz";

        position: absolute;

        top: -4px;
        left: 12px;

        font: bold 13px monospace;

        color: var(--accent);

        animation:
          tcSleep 2s ease-in-out infinite;
      }

      @keyframes tcSleep {

        0% {
          opacity: .2;
          transform: translateY(3px);
        }

        50% {
          opacity: 1;
        }

        100% {
          opacity: .2;
          transform: translateY(-10px);
        }

      }

      /* ======================================
         HEART ANIMATION
      ====================================== */

      #travel-cat .love {
        position: absolute;

        bottom: 80%;
        left: 15%;

        opacity: 0;

        color: #ff4268;

        text-shadow:
          0 1px 3px #492435;

        line-height: 1;

        pointer-events: none;

        user-select: none;
        -webkit-user-select: none;
      }

      /* ======================================
         MOBILE SIZE
      ====================================== */

      @media(max-width:600px) {

        #travel-cat .pet {
          width: 50px;
          height: 44px;
        }

        #travel-cat .hide {
          width: 25px;
          height: 25px;

          font-size: 15px;
        }

      }

      /* ======================================
         ACCESSIBILITY
      ====================================== */

      @media(prefers-reduced-motion:reduce) {

        #travel-cat,
        #travel-cat * {
          animation: none !important;
          transition: none !important;
        }

      }

    </style>

    <!-- ======================================
         CAT BUTTON
    ======================================= -->

    <button
      type="button"
      class="pet"
      aria-label="Pet the travelling cat"
      title="Pet me!">

      <svg
        viewBox="0 0 42 32"
        aria-hidden="true">

        <!-- Ground shadow -->

        <ellipse
          cx="23"
          cy="29"
          rx="16"
          ry="2"
          fill="#866395"
          opacity=".24">
        </ellipse>

        <g class="body">

          <!-- Tail -->

          <path
            class="tail"
            d="M13 21Q3 22 4 12Q4 7 7 9"
            fill="none"
            stroke="#96719d"
            stroke-width="4"
            stroke-linecap="round">
          </path>

          <g class="fur">

            <!-- Rear leg -->

            <rect
              class="leg"
              x="12"
              y="21"
              width="6"
              height="8"
              rx="2">
            </rect>

            <!-- Front leg -->

            <rect
              class="leg other"
              x="26"
              y="21"
              width="6"
              height="8"
              rx="2">
            </rect>

            <!-- Body -->

            <rect
              x="9"
              y="13"
              width="24"
              height="13"
              rx="6">
            </rect>

            <!-- Head and ears -->

            <path
              d="
                M21 10
                V3
                L27 7
                H33
                L39 3
                V17
                Q39 22 30 22
                T21 17Z
              ">
            </path>

          </g>

          <!-- Inner ears -->

          <path
            d="M23 7V10L26 9M37 7V10L34 9"
            fill="#ffafa2">
          </path>

          <!-- Eyes -->

          <path
            class="eyes"
            d="M26 13v3M35 13v3"
            stroke="#ffe491"
            stroke-width="2">
          </path>

          <!-- Nose -->

          <path
            d="M29 17h3l-1.5 2Z"
            fill="#ffada8">
          </path>

          <!-- Collar -->

          <path
            d="M22 21l10 2"
            stroke="#ef846e"
            stroke-width="2">
          </path>

          <!-- Bell -->

          <circle
            cx="28"
            cy="24"
            r="1.5"
            fill="#ffcf65">
          </circle>

        </g>

      </svg>

      <span
        class="love"
        aria-hidden="true">
        ♥
      </span>

    </button>

    <!-- Dismiss companion -->

    <button
      type="button"
      class="hide"
      aria-label="Hide cat for this tab"
      title="Hide cat for this tab">

      ×

    </button>

  `;

  document.body.append(box);

  // ==========================================
  // ELEMENT REFERENCES
  // ==========================================

  const pet = box.querySelector(".pet");

  const art = box.querySelector("svg");

  const love = box.querySelector(".love");

  const controller = new AbortController();

  const options = {
    passive: true,
    signal: controller.signal
  };

  // ==========================================
  // COMPANION STATE
  // ==========================================

  let last = window.scrollY;

  let time = performance.now();

  let count = 0;

  let sleep;
  let stop;
  let reset;
  let fade;
  let jump;
  let pulse;

  // ==========================================
  // WAKE AND SLEEP
  // ==========================================

  function wake() {

    box.classList.remove("sleep");

    clearTimeout(sleep);

    if (box.hidden) return;

    sleep = setTimeout(() => {

      box.classList.add("sleep");

    }, 15000);

  }

  // ==========================================
  // SCROLL MOVEMENT
  // ==========================================

  function move() {

    const now = performance.now();

    const dy = window.scrollY - last;

    const speed =
      Math.abs(dy) /
      Math.max(16, now - time);

    last = window.scrollY;

    time = now;

    const wasHidden = box.hidden;

    // Hide the miniature cat while
    // the homepage landscape is visible.

    box.hidden =
      !!hero &&
      hero.getBoundingClientRect().bottom >
      (header?.offsetHeight || 0);

    if (box.hidden) return;

    const sleepy =
      box.classList.contains("sleep");

    if (wasHidden || dy) {

      wake();

    }

    // Respect reduced motion preferences.

    if (reduced.matches) {

      box.style.right = "12px";

      return;

    }

    // ========================================
    // CALCULATE SCROLL PROGRESS
    // ========================================

    const end = Math.max(

      1,

      document.documentElement.scrollHeight -
      window.innerHeight

    );

    const progress = Math.max(

      0,

      Math.min(
        1,
        window.scrollY / end
      )

    );

    // Keep the companion towards
    // the right side of the screen.

    box.style.right =

      12 +

      progress *

      Math.min(
        170,
        window.innerWidth * .28
      ) +

      "px";

    if (!dy) return;

    // ========================================
    // CHANGE WALKING DIRECTION
    // ========================================

    art.style.transform =
      dy > 0
        ? "scaleX(-1)"
        : "";

    // ========================================
    // WAKE-UP STRETCH
    // ========================================

    if (sleepy) {

      pet.animate(

        [

          {
            transform: "scale(1.18,.72)"
          },

          {
            transform: "scale(1)"
          }

        ],

        450

      );

    }

    // ========================================
    // WALKING AND RUNNING
    // ========================================

    box.classList.add("walk");

    box.classList.toggle(

      "run",

      speed > 1.2 ||
      Math.abs(dy) > 100

    );

    clearTimeout(stop);

    stop = setTimeout(() => {

      box.classList.remove(
        "walk",
        "run"
      );

    }, 350);

  }

  // ==========================================
  // PREVENT ACCIDENTAL TEXT SELECTION
  // ==========================================

  box.addEventListener(
    "mousedown",
    event => {

      if (event.detail > 1) {

        event.preventDefault();

      }

    }
  );

  box.addEventListener(
    "selectstart",
    event => {

      event.preventDefault();

    }
  );

  box.addEventListener(
    "dragstart",
    event => {

      event.preventDefault();

    }
  );

  // ==========================================
  // PET THE TRAVELLING CAT
  // ==========================================

  pet.addEventListener(
    "click",
    () => {

      wake();

      count = Math.min(
        6,
        count + 1
      );

      clearTimeout(reset);

      // Reset heart size after four seconds.

      reset = setTimeout(() => {

        count = 0;

      }, 4000);

      // Heart grows from 18px to 48px.

      love.style.fontSize =
        12 + 6 * count + "px";

      jump?.cancel();

      pulse?.cancel();

      clearTimeout(fade);

      love.style.opacity = 1;

      if (!reduced.matches) {

        // ====================================
        // HAPPY LITTLE JUMP
        // ====================================

        jump = pet.animate(

          [

            {
              transform: "none"
            },

            {
              transform: "translateY(-14px)"
            },

            {
              transform: "none"
            }

          ],

          380

        );

        // ====================================
        // FLOATING HEART
        // ====================================

        pulse = love.animate(

          [

            {

              opacity: 1,

              transform: "scale(.6)"

            },

            {

              opacity: 1,

              transform: "translateY(-10px)"

            },

            {

              opacity: 0,

              transform: "translateY(-30px)"

            }

          ],

          {

            duration: 950,

            fill: "forwards"

          }

        );

      }

      fade = setTimeout(() => {

        love.style.opacity = 0;

      }, 950);

    }
  );

  // ==========================================
  // DISMISS COMPANION
  // ==========================================

  box.querySelector(".hide").onclick = () => {

    try {

      sessionStorage.setItem(
        key,
        "1"
      );

    } catch {}

    controller.abort();

    [
      sleep,
      stop,
      reset,
      fade
    ].forEach(clearTimeout);

    box.remove();

  };

  // ==========================================
  // EVENT LISTENERS
  // ==========================================

  for (const event of [

    "scroll",

    "resize",

    "pageshow",

    "load"

  ]) {

    window.addEventListener(
      event,
      move,
      options
    );

  }

  reduced.addEventListener(
    "change",
    move,
    options
  );

  // ==========================================
  // INITIALIZE COMPANION
  // ==========================================

  move();

})();

// END OF COMPANION.JS
