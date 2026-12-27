(() => {
  // Profile picture
  const portrait = document.querySelector(".portrait img");

  function showPortrait() {
    if (portrait.naturalWidth) {
      portrait.parentElement.hidden = false;
    }
  }

  portrait.addEventListener("load", showPortrait, { once: true });

  if (portrait.complete) showPortrait();

  // Interactive cat
  const cat = document.querySelector(".cat");
  let timer;

  function pet() {
    clearTimeout(timer);

    cat.classList.add("happy");

    timer = setTimeout(() => {
      cat.classList.remove("happy");
    }, 1100);
  }

  cat.hidden = false;
  cat.addEventListener("pointerenter", pet);
  cat.addEventListener("focus", pet);
  cat.addEventListener("click", pet);

  // Interactive lake ripples
  const scene = document.querySelector(".scene");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  let lastRipple = -Infinity;

  function ripple(event) {
    if (reduced.matches || event.target !== scene) return;

    if (
      event.type === "pointermove" &&
      (
        event.pointerType !== "mouse" ||
        event.timeStamp - lastRipple < 220
      )
    ) return;

    const bounds = scene.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    // Restrict ripples to the visible lake.
    // Avoid the skyline, flowers, cat, mug and laptop.

    if (
      y < .54 ||
      y > .725 ||
      x < .44 ||
      x > .81 ||
      (x < .605 && y > .63) ||
      (x > .63 && x < .69 && y > .56) ||
      (x > .745 && y > .67) ||
      (x > .79 && y > .59)
    ) return;

    lastRipple = event.timeStamp;

    const ring = document.createElement("span");

    ring.className = "ripple";
    ring.style.left = x * 100 + "%";
    ring.style.top = y * 100 + "%";

    scene.append(ring);

    setTimeout(() => ring.remove(), 1000);
  }

  scene.addEventListener("pointermove", ripple);
  scene.addEventListener("pointerdown", ripple);
})();
