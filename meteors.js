(() => {

  // ==========================================
  // DIVYANSH'S INTERACTIVE METEOR SYSTEM
  // ==========================================

  const scene = document.querySelector(".scene");

  if (!scene) return;

  if (scene.dataset.meteorsReady) return;

  scene.dataset.meteorsReady = "true";

  const reduced = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const MAX_METEORS = 5;

  const meteors = [];
  const particles = [];

  let frame = 0;
  let lastTime = 0;
  let constellationStart = null;

  // ==========================================
  // CREATE CANVAS
  // ==========================================

  const canvas = document.createElement("canvas");

  canvas.id = "meteor-canvas";

  canvas.setAttribute("aria-hidden", "true");

  Object.assign(canvas.style, {

    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "0",
    userSelect: "none"

  });

  scene.append(canvas);

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  let width = 0;
  let height = 0;

  // ==========================================
  // RESPONSIVE CANVAS
  // ==========================================

  function resize() {

    const bounds = scene.getBoundingClientRect();

    const ratio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    width = bounds.width;
    height = bounds.height;

    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);

    ctx.setTransform(
      ratio, 0,
      0, ratio,
      0, 0
    );

    meteors.length = 0;
    particles.length = 0;

    constellationStart = null;

  }

  resize();

  if ("ResizeObserver" in window) {

    new ResizeObserver(resize).observe(scene);

  } else {

    window.addEventListener("resize", resize);

  }

  // ==========================================
  // THEME COLOURS
  // ==========================================

  function colours() {

    const dark =
      document.documentElement.dataset.theme === "dark";

    if (dark) {

      return {

        head: "#ffffff",

        core: "#a3f6ff",

        middle: "#b08aff",

        tail: "rgba(123,81,255,0)",

        glow: "#906bff",

        particle: "#d5c5ff",

        text: "#fffaff",

        line: "#c3aeff"

      };

    }

    return {

      head: "#fffce5",

      core: "#ffca55",

      middle: "#ed6a23",

      tail: "rgba(231,89,24,0)",

      glow: "#ff9c27",

      particle: "#ef8c29",

      text: "#79380c",

      line: "#d4771f"

    };

  }

  // ==========================================
  // HELPER FUNCTIONS
  // ==========================================

  function random(min, max) {

    return min + Math.random() * (max - min);

  }

  function clamp(value, min, max) {

    return Math.max(
      min,
      Math.min(max, value)
    );

  }

  function point(meteor, t) {

    const progress = clamp(t, 0, 1);

    return {

      x: meteor.x + meteor.dx * progress,

      y:
        meteor.y +
        meteor.dy * progress +
        meteor.curve *
        progress *
        (1 - progress)

    };

  }

  // ==========================================
  // CREATE A SHOOTING STAR
  // ==========================================

  // Automatic nighttime shooting stars

  setInterval(() => {

    if (
      document.hidden ||
      reduced.matches ||
      meteors.length ||
      document.documentElement.dataset.theme !== "dark" ||
      scene.getBoundingClientRect().bottom < 100 ||
      document.querySelector("dialog[open]")
    ) return;

    const rect = scene.getBoundingClientRect();

    launch(
      Math.min(
        width * .77,
        innerWidth * .72 - rect.left
      ),
      height * .12
    );

  }, 60000);

  function launch(x, y) {

    if (reduced.matches) return;

    if (meteors.length >= MAX_METEORS) return;

    const bounds = scene.getBoundingClientRect();

    const visibleLeft =
      Math.max(0, -bounds.left);

    const visibleRight =
      Math.min(width, innerWidth - bounds.left);

    const middle =
      (visibleLeft + visibleRight) / 2;

    const direction =
      x > middle ? -1 : 1;

    const room = direction === 1
      ? visibleRight - x
      : x - visibleLeft;

    const distance = Math.min(

      random(140, 290),

      width * .25,

      room * .88

    );

    const dark =
      document.documentElement.dataset.theme === "dark";

    const meteor = {

      x,
      y,

      dx: direction * distance,

      dy: Math.min(

        random(35, 100),

        Math.max(8, height * .39 - y)

      ),

      curve: random(-38, -12),

      age: 0,

      duration: dark
        ? random(1000, 1550)
        : random(850, 1300),

      radius: random(2.4, 3.8),

      thickness: random(1.5, 2.8),

      trail: random(.28, .48)

    };

    meteors.push(meteor);

    // Five simultaneous meteors
    // unlock a multilingual constellation.

    if (
      meteors.length === MAX_METEORS &&
      constellationStart === null
    ) {

      constellationStart = performance.now();

    }

    startAnimation();

  }

  // ==========================================
  // SPARK PARTICLES
  // ==========================================

  function createParticle(position) {

    if (particles.length >= 100) return;

    particles.push({

      x: position.x,
      y: position.y,

      vx: random(-20, 20),
      vy: random(-16, 19),

      age: 0,

      duration: random(220, 580),

      size: random(.6, 1.8)

    });

  }

  function drawParticles(dt, palette) {

    for (let i = particles.length - 1; i >= 0; i--) {

      const particle = particles[i];

      particle.age += dt;

      if (particle.age >= particle.duration) {

        particles.splice(i, 1);

        continue;

      }

      particle.x += particle.vx * dt / 1000;

      particle.y += particle.vy * dt / 1000;

      const opacity =
        1 - particle.age / particle.duration;

      ctx.save();

      ctx.globalAlpha = opacity * .8;

      ctx.fillStyle = palette.particle;

      ctx.shadowBlur = 6;
      ctx.shadowColor = palette.glow;

      ctx.beginPath();

      ctx.arc(

        particle.x,

        particle.y,

        particle.size * opacity,

        0,

        Math.PI * 2

      );

      ctx.fill();

      ctx.restore();

    }

  }

  // ==========================================
  // DRAW METEOR
  // ==========================================

  function drawMeteor(meteor, dt, palette) {

    meteor.age += dt;

    const progress =
      meteor.age / meteor.duration;

    if (progress >= 1) return false;

    const travel =
      1 - Math.pow(1 - progress, 1.5);

    const head = point(meteor, travel);

    const tailProgress = Math.max(

      0,

      travel -
      meteor.trail * (1 - progress * .65)

    );

    const tail = point(
      meteor,
      tailProgress
    );

    const opacity = Math.min(

      1,

      (1 - progress) * 3.5

    );

    ctx.save();

    ctx.globalAlpha = opacity;

    // ========================================
    // GRADIENT TRAIL
    // ========================================

    const gradient = ctx.createLinearGradient(

      tail.x,

      tail.y,

      head.x,

      head.y

    );

    gradient.addColorStop(0, palette.tail);

    gradient.addColorStop(.48, palette.middle);

    gradient.addColorStop(.85, palette.core);

    gradient.addColorStop(1, palette.head);

    ctx.strokeStyle = gradient;

    ctx.lineWidth = meteor.thickness;

    ctx.lineCap = "round";

    ctx.shadowColor = palette.glow;

    ctx.shadowBlur = 12;

    ctx.beginPath();

    ctx.moveTo(tail.x, tail.y);

    for (let i = 1; i <= 16; i++) {

      const t =

        tailProgress +

        (travel - tailProgress) * i / 16;

      const position = point(meteor, t);

      ctx.lineTo(position.x, position.y);

    }

    ctx.stroke();

    // ========================================
    // GLOWING METEOR HEAD
    // ========================================

    ctx.fillStyle = palette.head;

    ctx.shadowBlur = 18;

    ctx.shadowColor = palette.glow;

    ctx.beginPath();

    ctx.arc(

      head.x,

      head.y,

      meteor.radius,

      0,

      Math.PI * 2

    );

    ctx.fill();

    // Small cross-shaped sparkle.

    ctx.strokeStyle = palette.core;

    ctx.lineWidth = 1;

    ctx.beginPath();

    ctx.moveTo(head.x - 6, head.y);
    ctx.lineTo(head.x + 6, head.y);

    ctx.moveTo(head.x, head.y - 6);
    ctx.lineTo(head.x, head.y + 6);

    ctx.stroke();

    ctx.restore();

    // ========================================
    // RELEASE STARDUST
    // ========================================

    if (

      progress < .85 &&

      Math.random() < Math.min(1, dt * .035)

    ) {

      createParticle(head);

    }

    return true;

  }

  // ==========================================
  // MULTILINGUAL CONSTELLATION
  // ==========================================

  function drawConstellation(now, palette) {

    if (constellationStart === null) return;

    const elapsed = now - constellationStart;

    if (elapsed > 3500) {

      constellationStart = null;

      return;

    }

    const characters = [

      "द",

      "D",

      "দ",

      "த"

    ];

    const bounds = scene.getBoundingClientRect();

    const mobile = innerWidth <= 864;

    const centerX = mobile

      ? -bounds.left + innerWidth * .52

      : width * .705;

    const centerY =
      height * .185;

    const spacing = clamp(

      innerWidth * .045,

      38,

      68

    );

    const fontSize = clamp(

      innerWidth * .028,

      23,

      42

    );

    const fadeOut = clamp(

      (3500 - elapsed) / 850,

      0,

      1

    );

    const points = characters.map((char, index) => {

      return {

        char,

        x: centerX + (index - 1.5) * spacing,

        y: centerY + (index % 2 ? 7 : -7)

      };

    });

    ctx.save();

    ctx.textAlign = "center";

    ctx.textBaseline = "middle";

    ctx.font =
      "600 " + fontSize + "px system-ui, sans-serif";

    // ========================================
    // CONNECTING CONSTELLATION LINES
    // ========================================

    for (let i = 0; i < points.length - 1; i++) {

      const start = points[i];

      const end = points[i + 1];

      const progress = clamp(

        (elapsed - 350 - i * 250) / 260,

        0,

        1

      );

      if (!progress) continue;

      ctx.globalAlpha = fadeOut * .6;

      ctx.strokeStyle = palette.line;

      ctx.lineWidth = 1;

      ctx.shadowColor = palette.glow;

      ctx.shadowBlur = 6;

      ctx.beginPath();

      ctx.moveTo(

        start.x,

        start.y + fontSize * .85

      );

      ctx.lineTo(

        start.x + (end.x - start.x) * progress,

        start.y +

        (end.y - start.y) * progress +

        fontSize * .85

      );

      ctx.stroke();

    }

    // ========================================
    // REVEAL EACH SCRIPT
    // ========================================

    points.forEach((position, index) => {

      const progress = clamp(

        (elapsed - 150 - index * 250) / 420,

        0,

        1

      );

      if (!progress) return;

      const opacity =

        progress *

        fadeOut;

      ctx.globalAlpha = opacity;

      ctx.fillStyle = palette.text;

      ctx.shadowColor = palette.glow;

      ctx.shadowBlur = 16;

      ctx.fillText(

        position.char,

        position.x,

        position.y + (1 - progress) * 12

      );

      // Glowing point underneath each letter.

      ctx.fillStyle = palette.head;

      ctx.shadowBlur = 12;

      ctx.beginPath();

      ctx.arc(

        position.x,

        position.y + fontSize * .85,

        2.5,

        0,

        Math.PI * 2

      );

      ctx.fill();

    });

    ctx.restore();

  }

  // ==========================================
  // ANIMATION LOOP
  // ==========================================

  function animate(now) {

    frame = 0;

    if (document.hidden || reduced.matches) {

      return;

    }

    const dt = Math.min(

      40,

      Math.max(1, now - lastTime)

    );

    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    const palette = colours();

    drawParticles(dt, palette);

    for (let i = meteors.length - 1; i >= 0; i--) {

      const alive = drawMeteor(

        meteors[i],

        dt,

        palette

      );

      if (!alive) {

        meteors.splice(i, 1);

      }

    }

    drawConstellation(now, palette);

    if (

      meteors.length ||

      particles.length ||

      constellationStart !== null

    ) {

      frame = requestAnimationFrame(animate);

    } else {

      ctx.clearRect(0, 0, width, height);

    }

  }

  function startAnimation() {

    if (

      frame ||

      reduced.matches ||

      document.hidden

    ) return;

    lastTime = performance.now();

    frame = requestAnimationFrame(animate);

  }

  // ==========================================
  // SKY REGION
  // ==========================================

  function skyPosition(event) {

    if (event.target !== scene) return null;

    const bounds = scene.getBoundingClientRect();

    const x = event.clientX - bounds.left;

    const y = event.clientY - bounds.top;

    const percentageX =
      x / bounds.width * 100;

    const percentageY =
      y / bounds.height * 100;

    const sky =

      percentageX >= 0 &&

      percentageX < 86 &&

      percentageY >= 0 &&

      percentageY < (

        percentageX < 56 ? 38 : 31

      );

    if (!sky) return null;

    return { x, y };

  }

  // ==========================================
  // REPLACE ORIGINAL METEOR INTERACTION
  // ==========================================

  scene.addEventListener(

    "click",

    event => {

      const position = skyPosition(event);

      if (!position) return;

      // Prevent the old meteor system
      // from launching a duplicate meteor.

      event.stopImmediatePropagation();

      if (

        event.button !== 0 ||

        reduced.matches

      ) return;

      launch(

        position.x,

        position.y

      );

    },

    true

  );

  // ==========================================
  // PERFORMANCE AND ACCESSIBILITY
  // ==========================================

  function clearEffects() {

    cancelAnimationFrame(frame);

    frame = 0;

    meteors.length = 0;

    particles.length = 0;

    constellationStart = null;

    ctx.clearRect(0, 0, width, height);

  }

  document.addEventListener(

    "visibilitychange",

    () => {

      if (document.hidden) {

        clearEffects();

      }

    }

  );

  reduced.addEventListener(

    "change",

    () => {

      if (reduced.matches) {

        clearEffects();

      }

    }

  );

})();

// END OF METEORS.JS
