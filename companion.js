(() => {

  // ==========================================
  // DIVYANSH'S TRAVELLING CAT — VERSION 2
  // ==========================================

  if (document.getElementById("travel-cat")) return;

  const hero = document.querySelector(".hero");
  const header = document.querySelector(".site-header");

  const reduced = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const hideKey = "hide-travel-cat";
  const modeKey = "travel-cat-mode";

  function read(key) {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function save(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch {}
  }

  // ==========================================
  // MULTILINGUAL METEOR EASTER EGG
  // ==========================================

  const secret = document.querySelector(".scene .secret");

  if (secret) {

    secret.innerHTML = `
      <span lang="hi">द</span>
      <span lang="en">D</span>
      <span lang="bn">দ</span>
      <span lang="ta">த</span>
    `;

    secret.classList.add("multilingual-secret");

  }

  // ==========================================
  // CREATE COMPANION
  // ==========================================

  const box = document.createElement("div");

  box.id = "travel-cat";
  box.hidden = true;

  box.innerHTML = `

  <style>

    /* ========================================
       MULTILINGUAL EASTER EGG
    ======================================== */

    .scene .multilingual-secret {
      display: flex;
      align-items: center;
      justify-content: center;

      gap: clamp(7px, 1vw, 18px);

      left: 60%;
      top: 12%;

      white-space: nowrap;

      font-family: system-ui, sans-serif;
      font-size: clamp(20px, 2.8vw, 44px);
      font-weight: 650;

      color: #713c18;

      text-shadow:
        0 0 7px #fff6bd,
        0 0 15px #ffbd55,
        0 0 25px #ffa43b;

      pointer-events: none;

      user-select: none;
      -webkit-user-select: none;
    }

    [data-theme=dark] .scene .multilingual-secret {
      color: #fffaff;

      text-shadow:
        0 0 7px #ffffff,
        0 0 16px #b39aff,
        0 0 28px #9562ff;
    }

    @media(max-width:54rem) {
      .scene .multilingual-secret {
        left: 55%;
        font-size: clamp(18px, 4.5vw, 30px);
      }
    }

    /* ========================================
       CAT POSITION
    ======================================== */

    #travel-cat {
      position: fixed;

      left: 0;
      bottom: calc(
        12px + env(safe-area-inset-bottom, 0px)
      );

      width: 80px;
      height: 62px;

      z-index: 4;

      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;

      -webkit-tap-highlight-color: transparent;

      will-change: transform;

      pointer-events: none;
    }

    #travel-cat[hidden],
    #travel-cat [hidden],
    #cat-treat[hidden] {
      display: none !important;
    }

    body:has(.edit-tools:not([hidden]))
    #travel-cat {
      bottom: 5rem;
    }

    #travel-cat button {
      padding: 0;
      margin: 0;

      border: 0;

      color: var(--ink);
      background: none;

      cursor: pointer;

      font: inherit;

      touch-action: manipulation;

      pointer-events: auto;
    }

    #travel-cat .pet {
      display: block;

      width: 100%;
      height: 100%;

      position: relative;
    }

    #travel-cat svg {
      width: 100%;
      height: 100%;

      pointer-events: none;

      overflow: visible;
    }

    /* ========================================
       CAT ARTWORK
    ======================================== */

    #travel-cat .fur {
      fill: #302640;
      stroke: #e7ac79;
      stroke-width: .75;
    }

    [data-theme=dark] #travel-cat .fur {
      fill: #292039;
      stroke: #e8beff;
    }

    #travel-cat .body {
      transform-origin: 24px 28px;

      transition: transform .3s ease;
    }

    #travel-cat .cat-head {
      transform-origin: 30px 18px;

      transition: transform .3s ease;
    }

    #travel-cat.curious .cat-head {
      transform: translateY(-2px) rotate(7deg);
    }

    /* ========================================
       TAIL
    ======================================== */

    #travel-cat .tail {
      transform-origin: 12px 20px;

      animation:
        tcTail 1.8s ease-in-out infinite alternate;
    }

    @keyframes tcTail {
      from {
        transform: rotate(-8deg);
      }

      to {
        transform: rotate(25deg);
      }
    }

    /* ========================================
       WALKING
    ======================================== */

    #travel-cat.walk .leg {
      animation:
        tcStep .22s ease-in-out infinite alternate;
    }

    #travel-cat.walk .other {
      animation-direction: alternate-reverse;
    }

    #travel-cat.walk .body {
      animation:
        tcBounce .38s ease-in-out infinite;
    }

    #travel-cat.run .leg {
      animation-duration: .1s;
    }

    #travel-cat.run .body {
      animation-duration: .19s;
    }

    @keyframes tcStep {

      from {
        transform: translate(-2px, 0);
      }

      to {
        transform: translate(3px, -3px);
      }

    }

    @keyframes tcBounce {

      0%, 100% {
        transform: translateY(0);
      }

      50% {
        transform: translateY(-1.6px);
      }

    }

    /* ========================================
       SITTING
    ======================================== */

    #travel-cat.sit .body {
      transform: scaleX(.86) translateY(1px);
    }

    #travel-cat.sit .leg {
      transform: translateY(-1px);
    }

    /* ========================================
       SLEEPING
    ======================================== */

    #travel-cat.sleep .body {
      transform: scale(.88, .65);
    }

    #travel-cat.sleep .eyes {
      transform: translateY(14px) scaleY(.13);
    }

    #travel-cat.sleep .tail {
      animation: none;
      transform: rotate(-35deg);
    }

    #travel-cat.sleep .pet::before {
      content: "Zzz";

      position: absolute;

      left: 12px;
      top: 2px;

      color: var(--accent);

      font: bold 14px monospace;

      animation:
        tcSleep 2s ease-in-out infinite;
    }

    @keyframes tcSleep {

      0% {
        opacity: 0;
        transform: translateY(5px);
      }

      45% {
        opacity: 1;
      }

      100% {
        opacity: 0;
        transform: translateY(-12px);
      }

    }

    /* ========================================
       EATING AND GROOMING
    ======================================== */

    #travel-cat.eating .cat-head {
      animation:
        tcEat .25s ease-in-out 4 alternate;
    }

    #travel-cat.groom .cat-head {
      animation:
        tcGroom .6s ease-in-out 3 alternate;
    }

    @keyframes tcEat {

      to {
        transform: translateY(5px) rotate(13deg);
      }

    }

    @keyframes tcGroom {

      to {
        transform: rotate(-18deg) translateY(3px);
      }

    }

    /* ========================================
       GROWING HEART
    ======================================== */

    #travel-cat .love {
      position: absolute;

      bottom: 78%;
      left: 20%;

      color: #ff486d;

      opacity: 0;

      line-height: 1;

      text-shadow:
        0 1px 3px #492435,
        0 0 6px #ffffff88;

      pointer-events: none;

      user-select: none;
      -webkit-user-select: none;
    }

    /* ========================================
       CAT MENU BUTTON
    ======================================== */

    #travel-cat .paw-menu {
      position: absolute;

      right: 0;
      top: -18px;

      width: 30px;
      height: 30px;

      font-size: 17px;

      border-radius: 50%;

      background: var(--paper);

      border: 1px solid var(--line);

      opacity: 0;

      transition:
        opacity .2s ease,
        transform .2s ease;
    }

    #travel-cat:hover .paw-menu,
    #travel-cat:focus-within .paw-menu,
    #travel-cat.menu-open .paw-menu {
      opacity: 1;
    }

    #travel-cat .paw-menu:hover {
      transform: scale(1.12);
    }

    /* ========================================
       CAT MENU
    ======================================== */

    #travel-cat .cat-menu {
      position: absolute;

      bottom: calc(100% + 24px);
      left: 0;

      width: min(175px, 85vw);

      padding: 6px;

      background: var(--paper);

      border: 1px solid var(--line);

      border-radius: 13px;

      box-shadow:
        0 10px 36px #17112728;

      pointer-events: auto;

      animation: tcMenu .2s ease both;
    }

    #travel-cat .cat-menu button {
      display: block;

      width: 100%;

      padding: 9px 11px;

      border-radius: 8px;

      text-align: left;

      white-space: nowrap;

      font-size: 14px;

      color: var(--body);
    }

    #travel-cat .cat-menu button:hover,
    #travel-cat .cat-menu button:focus-visible {
      background: var(--sky);

      color: var(--accent);
    }

    @keyframes tcMenu {

      from {
        opacity: 0;
        transform: translateY(7px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }

    }

    /* ========================================
       CAT TREAT
    ======================================== */

    #cat-treat {
      position: fixed;

      bottom: calc(
        15px + env(safe-area-inset-bottom, 0px)
      );

      z-index: 4;

      font-size: 24px;

      pointer-events: none;

      user-select: none;
      -webkit-user-select: none;

      transform: translateX(-50%);

      animation:
        tcTreat .5s ease-out both;
    }

    body:has(.edit-tools:not([hidden]))
    #cat-treat {
      bottom: 5rem;
    }

    @keyframes tcTreat {

      from {
        opacity: 0;
        transform:
          translate(-50%, -45px)
          rotate(-35deg);
      }

      70% {
        opacity: 1;
        transform:
          translate(-50%, 0)
          rotate(10deg);
      }

      to {
        opacity: 1;
        transform:
          translate(-50%, 0)
          rotate(0);
      }

    }

    /* ========================================
       RUNNING DUST
    ======================================== */

    .tc-dust {
      position: fixed;

      width: 5px;
      height: 5px;

      border-radius: 50%;

      background: var(--accent);

      opacity: .4;

      pointer-events: none;

      z-index: 3;

      animation:
        tcDust .45s ease-out forwards;
    }

    @keyframes tcDust {

      to {
        opacity: 0;
        transform:
          translateY(-13px)
          scale(1.8);
      }

    }

    /* ========================================
       FOOTER RESTORE BUTTON
    ======================================== */

    #cat-restore {
      font: inherit;

      color: var(--accent);

      cursor: pointer;

      border: 1px solid var(--line);

      background: transparent;

      padding: .4rem .8rem;

      border-radius: .6rem;
    }

    #cat-restore:hover {
      background: var(--sky);
    }

    /* ========================================
       MOBILE
    ======================================== */

    @media(max-width:600px) {

      #travel-cat {
        width: 58px;
        height: 46px;
      }

      #travel-cat .paw-menu {
        width: 30px;
        height: 30px;

        font-size: 15px;

        opacity: .8;
      }

      #cat-treat {
        font-size: 21px;
      }

    }

    @media(hover:none) {

      #travel-cat .paw-menu {
        opacity: .8;
      }

    }

    /* ========================================
       REDUCED MOTION
    ======================================== */

    @media(prefers-reduced-motion:reduce) {

      #travel-cat,
      #travel-cat *,
      #cat-treat {
        animation: none !important;
        transition: none !important;
      }

    }

  </style>

  <!-- ========================================
       TRAVELLING CAT
  ========================================= -->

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

        <!-- Body and legs -->

        <g class="fur">

          <rect
            class="leg"
            x="12"
            y="21"
            width="6"
            height="8"
            rx="2">
          </rect>

          <rect
            class="leg other"
            x="26"
            y="21"
            width="6"
            height="8"
            rx="2">
          </rect>

          <rect
            x="9"
            y="13"
            width="24"
            height="13"
            rx="6">
          </rect>

        </g>

        <!-- Head -->

        <g class="cat-head">

          <path
            class="fur"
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

          <!-- Ears -->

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

          <!-- Whiskers -->

          <path
            d="
              M24 17L18 16
              M24 19L18 20
              M36 17L41 16
              M36 19L41 20
            "
            stroke="#efd7bd"
            stroke-width=".6">
          </path>

        </g>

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

    <span class="love" aria-hidden="true">
      ♥
    </span>

  </button>

  <!-- Cat controls -->

  <button
    class="paw-menu"
    type="button"
    aria-label="Cat controls"
    aria-expanded="false"
    aria-controls="cat-options"
    title="Cat controls">
    🐾
  </button>

  <div
    class="cat-menu"
    id="cat-options"
    hidden>

    <button type="button" data-action="treat">
      🐟 Give a treat
    </button>

    <button type="button" data-action="left">
      ← Sit on left
    </button>

    <button type="button" data-action="right">
      → Sit on right
    </button>

    <button type="button" data-action="follow">
      🐾 Follow me
    </button>

    <button type="button" data-action="hide">
      ☾ Hide cat
    </button>

  </div>

  `;

  document.body.append(box);

  // ==========================================
  // ELEMENT REFERENCES
  // ==========================================

  const pet = box.querySelector(".pet");
  const art = box.querySelector("svg");
  const heart = box.querySelector(".love");

  const paw = box.querySelector(".paw-menu");
  const menu = box.querySelector(".cat-menu");

  // ==========================================
  // CREATE TREAT
  // ==========================================

  const treat = document.createElement("div");

  treat.id = "cat-treat";
  treat.textContent = "🐟";
  treat.hidden = true;

  treat.setAttribute("aria-hidden", "true");

  document.body.append(treat);

  // ==========================================
  // RESTORE BUTTON
  // ==========================================

  const restore = document.createElement("button");

  restore.id = "cat-restore";
  restore.type = "button";
  restore.textContent = "🐾 Show cat";

  const footer = document.querySelector(
    ".site-footer .wrap"
  );

  (footer || document.body).append(restore);

  // ==========================================
  // STATE
  // ==========================================

  let dismissed = read(hideKey) === "1";

  let mode = read(modeKey) || "follow";

  if (!["left", "right", "follow"].includes(mode)) {
    mode = "follow";
  }

  let x = 0;
  let direction = -1;

  let velocity = 0;
  let target = null;

  let previousScroll = scrollY;
  let previousTime = performance.now();

  let lastDirection = 0;
  let lastScroll = 0;

  let frame = 0;
  let lastFrame = 0;

  let initialized = false;
  let feeding = false;

  let sleepTimer;
  let groomTimer;
  let eatTimer;
  let eatFinish;
  let heartTimer;
  let heartReset;

  let heartCount = 0;

  let heartAnimation;
  let jumpAnimation;

  let lastDust = 0;

  // ==========================================
  // POSITION UTILITIES
  // ==========================================

  function width() {
    return box.offsetWidth ||
      (innerWidth <= 600 ? 58 : 80);
  }

  function leftEdge() {
    return 12;
  }

  function rightEdge() {

    return Math.max(
      12,
      document.documentElement.clientWidth -
      width() -
      12
    );

  }

  function clamp(value) {

    return Math.max(
      leftEdge(),
      Math.min(rightEdge(), value)
    );

  }

  function render() {

    x = clamp(x);

    box.style.transform =
      "translate3d(" + x + "px,0,0)";

    art.style.transform =
      direction < 0
        ? "scaleX(-1)"
        : "scaleX(1)";

  }

  // ==========================================
  // CAT SLEEP AND IDLE BEHAVIOUR
  // ==========================================

  function wake() {

    const sleeping =
      box.classList.contains("sleep");

    box.classList.remove("sleep", "groom");

    clearTimeout(sleepTimer);
    clearTimeout(groomTimer);

    if (box.hidden) return;

    if (sleeping && !reduced.matches) {

      pet.animate(

        [
          {
            transform: "scale(1.16,.72)"
          },
          {
            transform: "scale(1)"
          }
        ],

        480

      );

    }

    groomTimer = setTimeout(() => {

      if (
        !box.hidden &&
        !feeding &&
        !box.classList.contains("walk") &&
        menu.hidden &&
        !reduced.matches
      ) {

        box.classList.add("groom");

      }

    }, 7500);

    sleepTimer = setTimeout(() => {

      if (
        !box.hidden &&
        !feeding &&
        menu.hidden &&
        !box.classList.contains("walk")
      ) {

        box.classList.remove("groom");
        box.classList.add("sleep");

      }

    }, 15000);

  }

  function sit() {

    velocity = 0;

    box.classList.remove(
      "walk",
      "run"
    );

    box.classList.add("sit");

  }

  // ==========================================
  // GROWING HEART
  // ==========================================

  function showHeart() {

    heartCount = Math.min(
      6,
      heartCount + 1
    );

    clearTimeout(heartReset);
    clearTimeout(heartTimer);

    heartReset = setTimeout(() => {

      heartCount = 0;

    }, 4000);

    heart.style.fontSize =
      12 + heartCount * 6 + "px";

    heartAnimation?.cancel();

    heart.style.opacity = 1;

    if (!reduced.matches) {

      heartAnimation = heart.animate(

        [

          {
            opacity: 1,
            transform: "scale(.5)"
          },

          {
            opacity: 1,
            transform:
              "translateY(-12px) scale(1.12)"
          },

          {
            opacity: 0,
            transform:
              "translateY(-34px) scale(1)"
          }

        ],

        {
          duration: 1100,
          fill: "forwards"
        }

      );

    }

    heartTimer = setTimeout(() => {

      heart.style.opacity = 0;

    }, 1100);

  }

  // ==========================================
  // PETTING
  // ==========================================

  pet.addEventListener("click", () => {

    wake();

    showHeart();

    jumpAnimation?.cancel();

    if (!reduced.matches) {

      jumpAnimation = pet.animate(

        [

          {
            transform: "translateY(0)"
          },

          {
            transform: "translateY(-17px)"
          },

          {
            transform: "translateY(0)"
          }

        ],

        {
          duration: 380,
          easing: "ease-out"
        }

      );

    }

  });

  // Prevent accidental text selection.

  box.addEventListener("mousedown", event => {

    if (event.detail > 1) {
      event.preventDefault();
    }

  });

  box.addEventListener("selectstart", event => {

    event.preventDefault();

  });

  box.addEventListener("dragstart", event => {

    event.preventDefault();

  });

  // ==========================================
  // RUNNING DUST PARTICLES
  // ==========================================

  function dust(now) {

    if (
      reduced.matches ||
      now - lastDust < 110
    ) return;

    lastDust = now;

    const particle =
      document.createElement("i");

    particle.className = "tc-dust";

    particle.setAttribute(
      "aria-hidden",
      "true"
    );

    const bounds =
      box.getBoundingClientRect();

    particle.style.left =

      (
        direction > 0
          ? bounds.left + 8
          : bounds.right - 8
      ) + "px";

    particle.style.top =
      bounds.bottom - 8 + "px";

    document.body.append(particle);

    setTimeout(() => {

      particle.remove();

    }, 500);

  }

  // ==========================================
  // MOVEMENT ENGINE
  // ==========================================

  function startMoving() {

    if (
      frame ||
      box.hidden ||
      document.hidden ||
      !menu.hidden
    ) return;

    lastFrame = performance.now();

    frame = requestAnimationFrame(animate);

  }

  function animate(now) {

    frame = 0;

    if (
      box.hidden ||
      document.hidden ||
      !menu.hidden
    ) return;

    const dt = Math.min(
      .05,
      Math.max(0, (now - lastFrame) / 1000)
    );

    lastFrame = now;

    // Move towards a fixed destination.

    if (target !== null) {

      target = clamp(target);

      const distance = target - x;

      if (
        Math.abs(distance) < 3 ||
        reduced.matches
      ) {

        x = target;
        target = null;

        render();
        sit();

        if (feeding) {
          eatTreat();
        } else {
          wake();
        }

        return;

      }

      direction = Math.sign(distance);

      const speed = Math.min(
        650,
        Math.max(115, Math.abs(distance) * 4)
      );

      velocity = direction * speed;

      x += direction * Math.min(
        Math.abs(distance),
        speed * dt
      );

    } else {

      // Slow down after scrolling stops.

      if (
        mode !== "follow" ||
        reduced.matches
      ) {

        sit();

        return;

      }

      if (now - lastScroll > 140) {

        velocity *= Math.exp(-5 * dt);

      }

      if (Math.abs(velocity) < 12) {

        sit();
        wake();

        return;

      }

      x += velocity * dt;

      // Turn around at the edges.

      if (x <= leftEdge()) {

        x = leftEdge();

        direction = 1;

        velocity = Math.abs(velocity);

      }

      if (x >= rightEdge()) {

        x = rightEdge();

        direction = -1;

        velocity = -Math.abs(velocity);

      }

    }

    box.classList.remove(
      "sit",
      "sleep",
      "groom"
    );

    box.classList.add("walk");

    const running =
      Math.abs(velocity) > 320;

    box.classList.toggle("run", running);

    if (running) {
      dust(now);
    }

    render();

    frame = requestAnimationFrame(animate);

  }

  // ==========================================
  // CAT VISIBILITY
  // ==========================================

  function updateVisibility() {

    const landscapeVisible =

      !!hero &&

      hero.getBoundingClientRect().bottom >

      (header?.offsetHeight || 0);

    const wasHidden = box.hidden;

    box.hidden =
      dismissed || landscapeVisible;

    restore.hidden = !dismissed;

    if (box.hidden) {

      closeMenu();

      cancelAnimationFrame(frame);

      frame = 0;

      sit();

      cancelTreat();

      clearTimeout(sleepTimer);
      clearTimeout(groomTimer);

      return;

    }

    if (!initialized || wasHidden) {

      x = mode === "left"
        ? leftEdge()
        : rightEdge();

      direction = mode === "left"
        ? 1
        : -1;

      initialized = true;

      render();
      sit();
      wake();

    }

  }

  // ==========================================
  // SCROLL INTERACTION
  // ==========================================

  function onScroll() {

    const now = performance.now();

    const difference =
      scrollY - previousScroll;

    const elapsed = Math.max(
      16,
      now - previousTime
    );

    previousScroll = scrollY;
    previousTime = now;

    updateVisibility();

    if (
      box.hidden ||
      !difference ||
      feeding ||
      !menu.hidden
    ) return;

    wake();

    if (
      mode !== "follow" ||
      reduced.matches ||
      target !== null
    ) return;

    const scrollDirection =
      difference > 0 ? -1 : 1;

    // Reverse direction when scrolling reverses.

    if (
      scrollDirection !== lastDirection ||
      now - lastScroll > 500
    ) {

      direction = scrollDirection;

    }

    lastDirection = scrollDirection;

    const scrollSpeed =
      Math.abs(difference) / elapsed;

    const speed = Math.min(

      650,

      145 + scrollSpeed * 115

    );

    velocity = direction * speed;

    lastScroll = now;

    startMoving();

  }

  // ==========================================
  // LEFT AND RIGHT POSITIONING
  // ==========================================

  function chooseSide(side) {

    cancelTreat();

    mode = side;

    save(modeKey, mode);

    closeMenu();

    wake();

    target = side === "left"
      ? leftEdge()
      : rightEdge();

    startMoving();

  }

  function follow() {

    cancelTreat();

    mode = "follow";

    save(modeKey, mode);

    target = null;

    lastDirection = 0;

    closeMenu();

    sit();

    wake();

  }

  // ==========================================
  // GIVE THE CAT A TREAT
  // ==========================================

  function cancelTreat() {

    clearTimeout(eatTimer);
    clearTimeout(eatFinish);

    feeding = false;

    treat.hidden = true;

    target = null;

    box.classList.remove("eating");

  }

  function giveTreat() {

    cancelTreat();

    closeMenu();

    wake();

    feeding = true;

    // Place the treat away from the cat.

    const destination =

      x < innerWidth / 2

        ? clamp(x + Math.min(260, innerWidth * .42))

        : clamp(x - Math.min(260, innerWidth * .42));

    direction = destination > x ? 1 : -1;

    const fishX = destination +

      width() * (direction > 0 ? .73 : .27);

    treat.style.left = fishX + "px";

    treat.hidden = false;

    target = destination;

    startMoving();

  }

  function eatTreat() {

    sit();

    box.classList.add("eating");

    eatTimer = setTimeout(() => {

      treat.hidden = true;

      showHeart();

    }, 600);

    eatFinish = setTimeout(() => {

      box.classList.remove("eating");

      feeding = false;

      wake();

      // Return to the preferred side.

      if (
        mode === "left" ||
        mode === "right"
      ) {

        target = mode === "left"
          ? leftEdge()
          : rightEdge();

        startMoving();

      }

    }, 1200);

  }

  // ==========================================
  // CAT CONTROL MENU
  // ==========================================

  function closeMenu() {

    menu.hidden = true;

    box.classList.remove("menu-open");

    paw.setAttribute(
      "aria-expanded",
      "false"
    );

  }

  function openMenu() {

    wake();

    cancelAnimationFrame(frame);

    frame = 0;

    sit();

    menu.hidden = false;

    box.classList.add("menu-open");

    paw.setAttribute(
      "aria-expanded",
      "true"
    );

    // Keep menu inside the screen.

    const menuWidth = menu.offsetWidth;

    const position = Math.max(

      8,

      Math.min(
        x,
        innerWidth - menuWidth - 8
      )

    );

    menu.style.left =
      position - x + "px";

  }

  paw.addEventListener("click", () => {

    if (menu.hidden) {

      openMenu();

    } else {

      closeMenu();

      wake();

      if (target !== null) {
        startMoving();
      }

    }

  });

  menu.addEventListener("click", event => {

    const action =
      event.target.closest("[data-action]");

    if (!action) return;

    switch (action.dataset.action) {

      case "treat":

        giveTreat();

        break;

      case "left":

        chooseSide("left");

        break;

      case "right":

        chooseSide("right");

        break;

      case "follow":

        follow();

        break;

      case "hide":

        dismissed = true;

        save(hideKey, "1");

        closeMenu();

        updateVisibility();

        break;

    }

  });

  // ==========================================
  // RESTORE HIDDEN CAT
  // ==========================================

  restore.addEventListener("click", () => {

    dismissed = false;

    save(hideKey, "0");

    updateVisibility();

    if (!box.hidden) {

      showHeart();

      pet.focus({
        preventScroll: true
      });

    }

  });

  // ==========================================
  // CLICK EMPTY SIDE MARGINS TO CALL CAT
  // ==========================================

  document.addEventListener("click", event => {

    if (
      box.contains(event.target) ||
      restore.contains(event.target)
    ) return;

    if (!menu.hidden) {

      closeMenu();

      wake();

      if (target !== null) {
        startMoving();
      }

      return;

    }

    if (
      box.hidden ||
      feeding ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    // Never interrupt existing interactive content.

    if (event.target.closest(

      "a, button, input, textarea, select, " +
      "label, pre, code, figure, svg, img, " +
      "video, dialog, .entry, .contact, " +
      ".site-header, .site-footer, .hero, " +
      ".edit-tools, [contenteditable]"

    )) return;

    if (
      window.getSelection()?.toString().length
    ) return;

    const content =

      document.querySelector(".project-article") ||

      document.querySelector("main .section");

    if (!content) return;

    const bounds =
      content.getBoundingClientRect();

    // Only react to clicks outside the content.

    if (event.clientX < bounds.left - 3) {

      chooseSide("left");

    } else if (
      event.clientX > bounds.right + 3
    ) {

      chooseSide("right");

    }

  });

  // ==========================================
  // CAT NOTICES NEARBY CURSOR
  // ==========================================

  document.addEventListener(
    "pointermove",
    event => {

      if (
        box.hidden ||
        event.pointerType !== "mouse" ||
        reduced.matches ||
        feeding ||
        box.classList.contains("sleep")
      ) return;

      const bounds =
        box.getBoundingClientRect();

      const centerX =
        bounds.left + bounds.width / 2;

      const centerY =
        bounds.top + bounds.height / 2;

      const distance = Math.hypot(

        event.clientX - centerX,

        event.clientY - centerY

      );

      const curious = distance < 125;

      box.classList.toggle(
        "curious",
        curious
      );

      if (
        curious &&
        !box.classList.contains("walk")
      ) {

        direction =
          event.clientX < centerX ? -1 : 1;

        render();

      }

    },

    {
      passive: true
    }

  );

  // ==========================================
  // KEYBOARD SUPPORT
  // ==========================================

  document.addEventListener("keydown", event => {

    if (
      event.key === "Escape" &&
      !menu.hidden
    ) {

      closeMenu();

      paw.focus({
        preventScroll: true
      });

      wake();

      if (target !== null) {
        startMoving();
      }

    }

  });

  // ==========================================
  // PAGE AND WINDOW EVENTS
  // ==========================================

  window.addEventListener(
    "scroll",
    onScroll,
    {
      passive: true
    }
  );

  function resize() {

    updateVisibility();

    if (box.hidden) return;

    if (feeding) {
      cancelTreat();
    }

    if (mode === "left") {
      x = leftEdge();
    }

    if (mode === "right") {
      x = rightEdge();
    }

    render();

    if (!menu.hidden) {
      openMenu();
    }

  }

  window.addEventListener("resize", resize);

  window.addEventListener("load", resize);

  window.addEventListener("pageshow", () => {

    dismissed = read(hideKey) === "1";

    mode = read(modeKey) || "follow";

    previousScroll = scrollY;

    resize();

  });

  document.addEventListener(
    "visibilitychange",
    () => {

      if (document.hidden) {

        cancelAnimationFrame(frame);

        frame = 0;

        sit();

      } else {

        updateVisibility();

        if (!box.hidden) {

          wake();

          if (target !== null) {
            startMoving();
          }

        }

      }

    }
  );

  reduced.addEventListener("change", () => {

    if (reduced.matches) {

      velocity = 0;

      sit();

    }

    render();

  });

  // ==========================================
  // INITIALIZE
  // ==========================================

  updateVisibility();

  if (!box.hidden) {

    render();

    sit();

    wake();

  }

})();

// END OF COMPANION.JS
