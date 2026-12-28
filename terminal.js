(() => {

  // ==========================================
  // DIVYANSH'S PORTFOLIO TERMINAL V3
  // ==========================================

  const laptop =
    document.querySelector(".laptop");

  if (!laptop) return;

  if (document.getElementById("desk")) return;

  // ==========================================
  // TERMINAL STYLING
  // ==========================================

  const style =
    document.createElement("style");

  style.textContent = `

    #desk {

      width: min(92vw, 610px);

      max-width: 610px;

      max-height: 85vh;
      max-height: 85dvh;

      margin: auto;

      padding: 0;

      background: #101323;

      color: #e8e8fa;

      border: 1px solid #3c4165;

      border-radius: 17px;

      overflow: hidden;

      font-family:
        "SFMono-Regular",
        Consolas,
        "Liberation Mono",
        monospace;

      font-size: 14px;

      line-height: 1.65;

      box-shadow:
        0 30px 100px #0008;

    }

    #desk[open] {

      display: flex;

      flex-direction: column;

    }

    #desk::backdrop {

      background: #070819ad;

      backdrop-filter: blur(7px);

    }

    #desk * {

      box-sizing: border-box;

    }

    #desk .terminal-title {

      display: flex;

      align-items: center;

      justify-content: space-between;

      gap: 12px;

      padding: 14px 18px;

      background: #191d32;

      border-bottom: 1px solid #303651;

    }

    #desk .terminal-title strong {

      color: #c5cced;

      font-size: 13px;

      font-weight: 500;

    }

    #desk .lights {

      display: flex;

      gap: 6px;

    }

    #desk .lights i {

      width: 10px;

      height: 10px;

      border-radius: 50%;

      background: #ff7575;

    }

    #desk .lights i:nth-child(2) {

      background: #ffc665;

    }

    #desk .lights i:nth-child(3) {

      background: #75db9d;

    }

    #desk button {

      float: none;

      cursor: pointer;

      font-family: inherit;

    }

    #desk .terminal-close {

      color: #c8cee8;

      background: transparent;

      border: none;

      font-size: 23px;

      padding: 0 4px;

      line-height: 1;

    }

    #desk .terminal-close:hover {

      color: #ff9393;

    }

    #desk .terminal-body {

      padding: 20px;

      overflow-y: auto;

      min-height: 0;

      scrollbar-width: thin;

      scrollbar-color:
        #464c70 transparent;

    }

    #desk .welcome {

      color: #b1f5cf;

      font-weight: 600;

      font-size: 16px;

      margin: 0 0 5px;

    }

    #desk .hint {

      margin: 0 0 18px;

      color: #abb4d4;

      font-size: 13px;

    }

    #desk .command-group {

      margin-bottom: 16px;

    }

    #desk .command-heading {

      margin-bottom: 7px;

      color: #a4afcf;

      font-size: 11px;

      text-transform: uppercase;

      letter-spacing: .1em;

    }

    #desk .commands {

      display: flex;

      flex-wrap: wrap;

      gap: 7px;

    }

    #desk .cmd {

      padding: 5px 10px;

      font-size: 12px;

      color: #d4c2ff;

      border: 1px solid #414767;

      background: #1c2138;

      border-radius: 7px;

      transition:
        background .2s,
        transform .2s;

    }

    #desk .cmd:hover {

      background: #303554;

      transform: translateY(-2px);

    }

    #desk .muffin-commands .cmd {

      color: #ffcf96;

      border-color: #514237;

      background: #29212b;

    }

    #desk .muffin-commands .cmd:hover {

      background: #483343;

    }

    #desk .terminal-output {

      padding-top: 15px;

      margin-top: 15px;

      border-top: 1px solid #303651;

      color: #e8e8fa;

      white-space: pre-wrap;

      overflow-wrap: anywhere;

      font-size: 14px;

      line-height: 1.65;

    }

    #desk .terminal-output:empty {

      display: none;

    }

    #desk .last-command {

      margin-bottom: 12px;

      color: #87dfab;

    }

    #desk .terminal-form {

      display: flex;

      align-items: center;

      gap: 12px;

      background: #151a2e;

      border-top: 1px solid #303651;

      padding: 15px 20px;

    }

    #desk .prompt {

      color: #89e8ad;

      font-weight: 700;

    }

    #desk input {

      width: auto;

      flex: 1;

      min-width: 0;

      padding: 0;

      border: none;

      outline: none;

      background: transparent;

      color: #fff;

      font: inherit;

      font-size: 16px;

      caret-color: #b1f5cf;

    }

    #desk input::placeholder {

      color: #929cbd;

    }

    #desk .terminal-form:focus-within {

      box-shadow:
        inset 0 -2px #a98aff;

    }

    #desk .enter {

      font-size: 17px;

      color: #b9a4ff;

      background: transparent;

      border: none;

    }

    /* MUFFIN PROFILE */

    #desk .muffin-profile {

      display: flex;

      align-items: center;

      gap: 20px;

      padding: 17px;

      background: #1b2037;

      border: 1px solid #414767;

      border-radius: 13px;

      white-space: normal;

    }

    #desk .muffin-portrait {

      width: 95px;

      flex-shrink: 0;

      animation:
        terminalMuffin 3s ease-in-out infinite;

    }

    @keyframes terminalMuffin {

      0%, 100% {

        transform: translateY(0);

      }

      50% {

        transform: translateY(-5px);

      }

    }

    #desk .muffin-info {

      flex: 1;

      min-width: 0;

    }

    #desk .muffin-name {

      color: #ffce93;

      font-size: 22px;

      font-weight: 700;

      margin-bottom: 3px;

    }

    #desk .muffin-role {

      color: #bcaaff;

      margin-bottom: 10px;

      font-size: 13px;

    }

    #desk .muffin-line {

      color: #d9ddf4;

      font-size: 13px;

      margin-bottom: 5px;

    }

    #desk .muffin-line b {

      color: #a6b2d6;

      font-weight: 500;

    }

    #desk .terminal-table {

      display: grid;

      grid-template-columns:
        minmax(95px, auto) 1fr;

      gap: 8px 16px;

      white-space: normal;

      font-size: 13px;

    }

    #desk .terminal-table strong {

      color: #bba7ff;

      font-weight: 600;

    }

    #desk .terminal-table span {

      color: #dbe1f7;

    }

    @media(max-width:480px) {

      #desk .terminal-body {

        padding: 15px;

      }

      #desk .terminal-title strong {

        font-size: 11px;

      }

      #desk .muffin-profile {

        flex-direction: column;

        align-items: flex-start;

        gap: 10px;

      }

      #desk .muffin-portrait {

        width: 75px;

      }

      #desk .terminal-table {

        font-size: 12px;

        gap: 7px 10px;

      }

    }

    @media(prefers-reduced-motion:reduce) {

      #desk .muffin-portrait {

        animation: none;

      }

    }

  `;

  document.head.append(style);

  // ==========================================
  // CREATE TERMINAL WINDOW
  // ==========================================

  const dialog =
    document.createElement("dialog");

  dialog.id = "desk";

  dialog.setAttribute(
    "aria-label",
    "Divyansh's portfolio terminal"
  );

  dialog.innerHTML = `

    <div class="terminal-title">

      <div class="lights" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
      </div>

      <strong>
        divyansh@iiserb:~$
      </strong>

      <button
        class="terminal-close"
        type="button"
        aria-label="Close terminal">
        ×
      </button>

    </div>

    <div class="terminal-body">

      <div class="welcome">
        Welcome to my workspace.
      </div>

      <p class="hint">
        Click a command or type one below.
        Try help for the complete list.
      </p>

      <div class="command-group">

        <div class="command-heading">
          Explore
        </div>

        <div class="commands">

          <button class="cmd" data-cmd="whoami">
            whoami
          </button>

          <button class="cmd" data-cmd="publications">
            publications
          </button>

          <button class="cmd" data-cmd="research">
            research
          </button>

          <button class="cmd" data-cmd="projects">
            projects
          </button>

          <button class="cmd" data-cmd="contact">
            contact
          </button>

          <button class="cmd" data-cmd="github">
            github
          </button>

          <button class="cmd" data-cmd="cv">
            cv
          </button>

        </div>

      </div>

      <div class="command-group muffin-commands">

        <div class="command-heading">
          Meet my research assistant
        </div>

        <div class="commands">

          <button class="cmd" data-cmd="muffin">
            muffin
          </button>

          <button class="cmd" data-cmd="pet-muffin">
            pet-muffin
          </button>

          <button class="cmd" data-cmd="feed-muffin">
            feed-muffin
          </button>

          <button class="cmd" data-cmd="muffin-stats">
            muffin-stats
          </button>

          <button class="cmd" data-cmd="meow">
            meow
          </button>

        </div>

      </div>

      <div class="command-group">

        <div class="command-heading">
          Utilities
        </div>

        <div class="commands">

          <button class="cmd" data-cmd="help">
            help
          </button>

          <button class="cmd" data-cmd="theme">
            theme
          </button>

          <button class="cmd" data-cmd="clear">
            clear
          </button>

          <button class="cmd" data-cmd="exit">
            exit
          </button>

        </div>

      </div>

      <div
        class="terminal-output"
        role="status"
        aria-live="polite"></div>

    </div>

    <form class="terminal-form">

      <span class="prompt">$</span>

      <input
        aria-label="Command"
        placeholder="Type a command..."
        autocomplete="off"
        spellcheck="false"
        autofocus>

      <button
        class="enter"
        type="submit"
        aria-label="Run command">

        ↵

      </button>

    </form>

  `;

  document.body.append(dialog);

  const input =
    dialog.querySelector("input");

  const output =
    dialog.querySelector(".terminal-output");

  const form =
    dialog.querySelector("form");

  const terminalBody =
    dialog.querySelector(".terminal-body");

  const closeButton =
    dialog.querySelector(".terminal-close");

  const history = [];

  let historyIndex = 0;

  // ==========================================
  // OPEN AND CLOSE
  // ==========================================

  laptop.addEventListener("click", () => {

    if (!dialog.open) {

      dialog.showModal();

    }

    input.focus();

  });

  closeButton.addEventListener("click", () => {

    dialog.close();

  });

  dialog.addEventListener("click", event => {

    if (event.target !== dialog) return;

    const bounds =
      dialog.getBoundingClientRect();

    if (

      event.clientX < bounds.left ||

      event.clientX > bounds.right ||

      event.clientY < bounds.top ||

      event.clientY > bounds.bottom

    ) {

      dialog.close();

    }

  });

  // ==========================================
  // OUTPUT HELPERS
  // ==========================================

  function scrollOutput() {

    requestAnimationFrame(() => {

      const top =

        output.getBoundingClientRect().top -

        terminalBody.getBoundingClientRect().top +

        terminalBody.scrollTop;

      terminalBody.scrollTo({

        top: Math.max(0, top - 20),

        behavior: matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"

      });

    });

  }

  function beginOutput(command) {

    output.replaceChildren();

    const label =
      document.createElement("div");

    label.className = "last-command";

    label.textContent = "$ " + command;

    output.append(label);

  }

  function print(message) {

    const text =
      document.createElement("div");

    text.textContent = message;

    output.append(text);

    scrollOutput();

  }

  function printTable(rows) {

    const table =
      document.createElement("div");

    table.className = "terminal-table";

    for (const [key, value] of rows) {

      const name =
        document.createElement("strong");

      const description =
        document.createElement("span");

      name.textContent = key;

      description.textContent = value;

      table.append(name, description);

    }

    output.append(table);

    scrollOutput();

  }

  // ==========================================
  // MUFFIN PROFILE
  // ==========================================

  function aboutMuffin() {

    const profile =
      document.createElement("div");

    profile.className = "muffin-profile";

    profile.innerHTML = `

      <svg
        class="muffin-portrait"
        viewBox="0 0 110 110"
        aria-hidden="true">

        <circle
          cx="55"
          cy="55"
          r="51"
          fill="#2c3152"/>

        <!-- Tail -->

        <path
          d="M66 87 Q99 97 96 70 Q94 59 85 65"
          fill="none"
          stroke="#bc9bea"
          stroke-width="7"
          stroke-linecap="round"/>

        <!-- Body -->

        <ellipse
          cx="54"
          cy="76"
          rx="25"
          ry="22"
          fill="#171628"
          stroke="#e8bc91"
          stroke-width="2"/>

        <!-- Head -->

        <path
          d="
            M24 44
            L24 17
            L43 31
            Q55 27 67 31
            L86 17
            L86 44
            Q96 75 55 76
            Q14 75 24 44Z
          "
          fill="#19162c"
          stroke="#ffd09f"
          stroke-width="2.5"
          stroke-linejoin="round"/>

        <!-- Ears -->

        <path
          d="
            M29 25L38 34L29 39Z
            M81 25L72 34L81 39Z
          "
          fill="#dd929e"/>

        <!-- Eyes -->

        <ellipse
          cx="41"
          cy="49"
          rx="4"
          ry="6"
          fill="#ffe59e"/>

        <ellipse
          cx="69"
          cy="49"
          rx="4"
          ry="6"
          fill="#ffe59e"/>

        <circle
          cx="42"
          cy="47"
          r="1.5"
          fill="white"/>

        <circle
          cx="70"
          cy="47"
          r="1.5"
          fill="white"/>

        <!-- Nose -->

        <path
          d="M51 57H59L55 61Z"
          fill="#ffadad"/>

        <!-- Smile -->

        <path
          d="M55 61Q50 68 46 62M55 61Q60 68 64 62"
          fill="none"
          stroke="#f6c6a5"
          stroke-width="1.5"/>

        <!-- Whiskers -->

        <path
          d="
            M35 58L14 54
            M35 63L15 66
            M75 58L96 54
            M75 63L95 66
          "
          stroke="#e8c09e"
          stroke-width="1.4"/>

        <!-- Collar -->

        <path
          d="M36 76Q55 84 74 76"
          stroke="#ff8e80"
          stroke-width="4"
          fill="none"/>

        <circle
          cx="55"
          cy="82"
          r="5"
          fill="#ffcf65"/>

        <!-- Paws -->

        <ellipse
          cx="43"
          cy="94"
          rx="10"
          ry="5"
          fill="#302943"
          stroke="#ffd09f"/>

        <ellipse
          cx="67"
          cy="94"
          rx="10"
          ry="5"
          fill="#302943"
          stroke="#ffd09f"/>

      </svg>

      <div class="muffin-info">

        <div class="muffin-name">
          Muffin
        </div>

        <div class="muffin-role">
          Research Assistant
        </div>

        <div class="muffin-line">
          <b>Department</b> · Applied Napping
        </div>

        <div class="muffin-line">
          <b>Speciality</b> · Interrupting experiments
        </div>

        <div class="muffin-line">
          <b>Favourite food</b> · Fish
        </div>

        <div class="muffin-line">
          <b>Research</b> · Multilingual meowing
        </div>

        <div class="muffin-line">
          <b>Status</b> ·
          <span class="live-status"></span>
        </div>

      </div>

    `;

    profile.querySelector(
      ".live-status"
    ).textContent =

      window.Muffin?.status() ||

      "Supervising Divyansh";

    output.append(profile);

    scrollOutput();

  }

  // ==========================================
  // COMMAND LIST
  // ==========================================

  function help() {

    printTable([

      ["whoami", "About Divyansh"],

      ["publications", "Published research"],

      ["research", "Current research"],

      ["projects", "Project gallery"],

      ["contact", "Contact information"],

      ["indicklar", "Open IndicKLAR"],

      ["neither", "Open Neither Here Nor There"],

      ["github", "GitHub profile"],

      ["scholar", "Google Scholar"],

      ["acl", "ACL Anthology"],

      ["linkedin", "LinkedIn profile"],

      ["cv", "Open résumé"],

      ["muffin", "Meet Muffin"],

      ["pet-muffin", "Pet Muffin"],

      ["feed-muffin", "Give Muffin a fish"],

      ["muffin-stats", "View session statistics"],

      ["show-muffin", "Restore companion"],

      ["hide-muffin", "Hide companion"],

      ["meow", "Talk to Muffin"],

      ["theme", "Switch day and night"],

      ["clear", "Clear output"],

      ["exit", "Close terminal"],

      ["↑ / ↓", "Command history"]

    ]);

  }

  // ==========================================
  // COMMAND HISTORY
  // ==========================================

  input.addEventListener("keydown", event => {

    if (event.key === "ArrowUp") {

      event.preventDefault();

      historyIndex = Math.max(
        0,
        historyIndex - 1
      );

      input.value = history[historyIndex] || "";

    }

    if (event.key === "ArrowDown") {

      event.preventDefault();

      historyIndex = Math.min(
        history.length,
        historyIndex + 1
      );

      input.value = history[historyIndex] || "";

    }

  });

  // ==========================================
  // EXTERNAL LINKS
  // ==========================================

  const profiles = {

    github:
      "https://github.com/tituatgithub",

    scholar:
      "https://scholar.google.com/citations?user=8tBWFcUAAAAJ&hl=en",

    acl:
      "https://aclanthology.org/people/divyansh-pathak/",

    linkedin:
      "https://www.linkedin.com/in/divyansh-p-83a513332/",

    cv:
      "/cv.pdf"

  };

  // ==========================================
  // RUN COMMAND
  // ==========================================

  function execute(value) {

    const command = value

      .trim()

      .toLowerCase()

      .replace(/\s+/g, " ");

    if (!command) return;

    history.push(command);

    historyIndex = history.length;

    input.value = "";

    beginOutput(command);

    if (

      Object.prototype.hasOwnProperty.call(
        profiles,
        command
      )

    ) {

      window.open(

        profiles[command],

        "_blank",

        "noopener,noreferrer"

      );

      print("Opening " + command + "…");

      return;

    }

    switch (command) {

      // ======================================
      // ABOUT DIVYANSH
      // ======================================

      case "whoami":

      case "about":

        printTable([

          ["Name", "Divyansh Pathak"],

          ["Institute", "IISER Bhopal"],

          ["Lab", "RPEI Lab"],

          ["Programme", "BS–MS"],

          ["Field", "Data Science and Engineering"],

          ["Research", "Multilingual NLP, interpretability and VLA models"],

          ["Assistant", "Muffin 🐾"]

        ]);

        break;

      // ======================================
      // NAVIGATION
      // ======================================

      case "publications":

      case "research":

      case "projects":

      case "contact":

        dialog.close();

        document.getElementById(

          command

        )?.scrollIntoView({

          behavior: matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth"

        });

        break;

      case "indicklar":

        dialog.close();

        location.href =
          "/publications/indicklar.html";

        break;

      case "neither":

        dialog.close();

        location.href =
          "/publications/neither-here-nor-there.html";

        break;

      // ======================================
      // MUFFIN
      // ======================================

      case "muffin":

      case "about muffin":

      case "about-muffin":

      case "cat":

        aboutMuffin();

        break;

      case "muffin-stats":

      case "muffin stats":

        if (!window.Muffin) {

          print("Muffin is still loading.");

          break;

        }

        const stats = window.Muffin.stats();

        printTable([

          ["Pets received", stats.pets],

          ["Treats offered", stats.treats],

          ["Status", stats.status],

          ["Productivity", "Questionable"],

          ["Cuteness", "Off the charts"],

          ["Reviewer score", "10/10"]

        ]);

        break;

      case "pet":

      case "pet-cat":

      case "pet muffin":

      case "pet-muffin":

        if (!window.Muffin) {

          print("Muffin is still loading.");

          break;

        }

        dialog.close();

        window.Muffin.pet();

        break;

      case "feed":

      case "fish":

      case "feed muffin":

      case "feed-muffin":

        if (!window.Muffin) {

          print("Muffin is still loading.");

          break;

        }

        dialog.close();

        window.Muffin.feed();

        break;

      case "show-muffin":

      case "show muffin":

        print(

          window.Muffin?.show() ||

          "Muffin is still loading."

        );

        break;

      case "hide-muffin":

      case "hide muffin":

        print(

          window.Muffin?.hide() ||

          "Muffin is still loading."

        );

        break;

      // ======================================
      // MUFFIN'S PERSONALITY
      // ======================================

      case "meow":

        const responses = [

          "Meow!",

          "Mrrrp?",

          "Where is my fish?",

          "I demand first authorship.",

          "Your GPU is warm. I like it.",

          "My loss is low. My hunger is high.",

          "Have you finished your experiments?",

          "Please allocate more treats.",

          "I have achieved state-of-the-art napping.",

          "Your paper needs more references to cats.",

          "I understand 18 languages and ignore all of them.",

          "Reviewer 2 was a dog.",

          "My context window is full of fish."

        ];

        print(

          "Muffin: " +

          responses[

            Math.floor(

              Math.random() * responses.length

            )

          ]

        );

        break;

      // ======================================
      // UTILITIES
      // ======================================

      case "theme":

        document.querySelector(
          ".theme-toggle"
        )?.click();

        print("Theme switched.");

        break;

      case "help":

      case "commands":

      case "ls":

        help();

        break;

      case "clear":

      case "cls":

        output.replaceChildren();

        terminalBody.scrollTop = 0;

        break;

      case "exit":

      case "close":

        dialog.close();

        break;

      default:

        print(

          "Command not found: " +

          command +

          "\n\nType help to see available commands."

        );

    }

    if (dialog.open) {

      input.focus({
        preventScroll: true
      });

    }

  }

  // ==========================================
  // CLICKABLE COMMANDS
  // ==========================================

  dialog.querySelectorAll(

    "[data-cmd]"

  ).forEach(button => {

    button.addEventListener(

      "click",

      () => {

        execute(button.dataset.cmd);

      }

    );

  });

  // ==========================================
  // KEYBOARD COMMANDS
  // ==========================================

  form.addEventListener(

    "submit",

    event => {

      event.preventDefault();

      execute(input.value);

    }

  );

})();

// END OF TERMINAL.JS
