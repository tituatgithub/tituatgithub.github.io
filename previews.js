(() => {

  // ========================================
  // PROJECT PREVIEW CONTENT
  // ========================================

  const data = {

    "1655": [
      "अ → A",
      "IndicKLAR covers 18 Indian languages and 11 code-mixed language pairs."
    ],

    "1748": [
      "EN ↔ HI ↔ MIX",
      "How do multilingual encoders represent Hindi–English code-mixed text?"
    ],

    "codemix-as-a-bridge": [
      "कौन → who → ?",
      "Follow the correct answer’s token rank across model layers."
    ],

    "multilingual-vla": [
      "उठाओ → ◇ → 🦾",
      "One manipulation task, different instructions. Ongoing research across Indian languages."
    ],

    "actionsic": [
      "▦ → ▥ → ▏",
      "3 bits per weight · 96.2% mean success across 4,000 LIBERO episodes."
    ],

    "muffin-tools": [
      "CSV → JSON → ▥",
      "Convert files, clean notebooks and edit PDFs locally in your browser."
    ],

    "indoml-datathon": [
      "▂ ▄ ▆ █",
      "Track 1 test set · 0.70 macro F1 · 0.87 accuracy."
    ],

    "ecosphere-x": [
      "◎ ─ ◉ ─ ◎",
      "An environmental knowledge graph connecting more than 1,000 entities."
    ],

    "road-safety": [
      "● · · · ↝ ⚑",
      "Search over 10,000 crash reports and examine zone-level risk."
    }

  };

  // ========================================
  // CREATE PREVIEWS
  // ========================================

  const entries =
    document.querySelectorAll(".entry");

  entries.forEach((entry, index) => {

    const title = entry.querySelector("h3");

    const link = entry.querySelector("a");

    const links = entry.querySelector(".links");

    if (!title || !link || !links) return;

    const key = link.pathname
      .replace(/\/$/, "")
      .split("/")
      .pop()
      .replace(".html", "")
      .split(".")
      .pop();

    const row = data[key];

    if (!row) return;

    // Preview button

    const button = document.createElement("button");

    button.type = "button";

    button.className = "peek";

    button.textContent = "Preview";

    // Preview container

    const panel = document.createElement("div");

    panel.id = "preview-" + index;

    panel.className = "summary";

    const illustration = document.createElement("b");

    illustration.setAttribute(
      "aria-hidden",
      "true"
    );

    const description =
      document.createElement("p");

    description.textContent = row[1];

    // Generate animated symbols

    for (const word of row[0].split(" ")) {

      const token = document.createElement("span");

      token.textContent = word;

      illustration.append(token);

    }

    panel.append(
      illustration,
      description
    );

    links.append(button);

    entry.append(panel);

    button.setAttribute(
      "aria-controls",
      panel.id
    );

    let pinned = false;

    let timer;

    // ======================================
    // SHOW OR HIDE PREVIEW
    // ======================================

    function show(open) {

      clearTimeout(timer);

      panel.hidden = !open;

      button.setAttribute(
        "aria-expanded",
        String(open)
      );

      button.textContent = pinned
        ? "Close preview"
        : "Preview";

    }

    show(false);

    // ======================================
    // MOUSE INTERACTIONS
    // ======================================

    title.addEventListener(
      "pointerenter",
      event => {

        if (event.pointerType !== "mouse") return;

        clearTimeout(timer);

        timer = setTimeout(() => {

          show(true);

        }, 350);

      }
    );

    entry.addEventListener(
      "pointerleave",
      () => {

        show(pinned);

      }
    );

    // ======================================
    // MOBILE AND KEYBOARD INTERACTIONS
    // ======================================

    button.addEventListener(
      "click",
      () => {

        pinned = !pinned;

        show(pinned);

      }
    );

    entry.addEventListener(
      "keydown",
      event => {

        if (event.key === "Escape") {

          pinned = false;

          show(false);

        }

      }
    );

  });

})();

// END OF PREVIEWS.JS
