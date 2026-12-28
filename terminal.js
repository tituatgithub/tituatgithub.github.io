(() => {

  // ==========================================
  // DIVYANSH'S INTERACTIVE TERMINAL
  // ==========================================

  const laptop =
    document.querySelector(".laptop");

  if (!laptop) return;

  if (document.getElementById("desk")) return;

  // ==========================================
  // CREATE TERMINAL
  // ==========================================

  const dialog =
    document.createElement("dialog");

  dialog.id = "desk";

  dialog.setAttribute(
    "aria-label",
    "Portfolio terminal"
  );

  dialog.innerHTML = `

    <form>

      <button
        type="button"
        aria-label="Close terminal">
        ×
      </button>

      <strong>
        divyansh@iiserb:~$
      </strong>

      <p>
        Welcome to my little corner
        of the internet.
      </p>

      <p>
        Type help to explore.
        Type muffin to meet my research assistant.
      </p>

      <output
        aria-live="polite"
        style="
          white-space:pre-wrap;
          overflow-wrap:anywhere;
          max-height:45vh;
          overflow-y:auto;
        ">
      </output>

      <label>

        $

        <input
          aria-label="Command"
          autocomplete="off"
          spellcheck="false"
          autofocus>

      </label>

    </form>

  `;

  document.body.append(dialog);

  const input =
    dialog.querySelector("input");

  const output =
    dialog.querySelector("output");

  const closeButton =
    dialog.querySelector("button");

  const form =
    dialog.querySelector("form");

  const history = [];

  let historyIndex = 0;

  // ==========================================
  // OPEN AND CLOSE TERMINAL
  // ==========================================

  laptop.addEventListener(

    "click",

    () => {

      if (!dialog.open) {

        dialog.showModal();

      }

      input.focus();

    }

  );

  closeButton.addEventListener(

    "click",

    () => {

      dialog.close();

    }

  );

  // ==========================================
  // OUTPUT
  // ==========================================

  function print(message) {

    output.textContent = message;

    output.scrollTop = 0;

  }

  // ==========================================
  // OPEN EXTERNAL PROFILE
  // ==========================================

  function openProfile(url) {

    window.open(

      url,

      "_blank",

      "noopener,noreferrer"

    );

  }

  // ==========================================
  // MUFFIN BIOGRAPHY
  // ==========================================

  function aboutMuffin() {

    const status =

      window.Muffin?.status() ||

      "Supervising Divyansh";

    print([

      "      /\\\\_/\\\\",

      "     ( o.o )",

      "      > ^ <",

      "",

      "Name: Muffin",

      "Occupation: Research Assistant",

      "Department: Applied Napping",

      "Speciality: Interrupting experiments",

      "Favourite food: Fish",

      "Research interests:",

      "  - Feline intelligence",

      "  - Treat allocation",

      "  - Multilingual meowing",

      "",

      "Status: " + status,

      "",

      "Try pet-muffin or feed-muffin!"

    ].join("\\n"));

  }

  // ==========================================
  // MUFFIN STATISTICS
  // ==========================================

  function muffinStats() {

    if (!window.Muffin) {

      print("Muffin is still loading.");

      return;

    }

    const stats = window.Muffin.stats();

    print([

      "MUFFIN'S SESSION REPORT",

      "-----------------------",

      "",

      "Pets received: " + stats.pets,

      "Treats offered: " + stats.treats,

      "Current status: " + stats.status,

      "",

      "Productivity: Questionable",

      "Cuteness: Off the charts",

      "",

      "Statistics are local to this tab."

    ].join("\\n"));

  }

  // ==========================================
  // HELP COMMAND
  // ==========================================

  function help() {

    print([

      "AVAILABLE COMMANDS",

      "------------------",

      "",

      "whoami        About Divyansh",

      "publications  Research papers",

      "research      Current research",

      "projects      Personal projects",

      "contact       Contact details",

      "github        GitHub profile",

      "scholar       Google Scholar",

      "acl           ACL Anthology",

      "linkedin      LinkedIn profile",

      "cv            Open résumé",

      "",

      "MUFFIN COMMANDS",

      "---------------",

      "",

      "muffin        Meet Muffin",

      "pet-muffin    Give Muffin pets",

      "feed-muffin   Give Muffin a fish",

      "muffin-stats  Session statistics",

      "show-muffin   Bring Muffin back",

      "hide-muffin   Let Muffin rest",

      "meow          Talk to Muffin",

      "",

      "OTHER COMMANDS",

      "--------------",

      "",

      "theme         Toggle theme",

      "clear         Clear terminal",

      "exit          Close terminal",

      "",

      "Use ↑ and ↓ for command history."

    ].join("\\n"));

  }

  // ==========================================
  // COMMAND HISTORY
  // ==========================================

  input.addEventListener(

    "keydown",

    event => {

      if (event.key === "ArrowUp") {

        event.preventDefault();

        if (historyIndex > 0) {

          historyIndex--;

          input.value = history[historyIndex];

        }

      }

      if (event.key === "ArrowDown") {

        event.preventDefault();

        if (historyIndex < history.length - 1) {

          historyIndex++;

          input.value = history[historyIndex];

        } else {

          historyIndex = history.length;

          input.value = "";

        }

      }

    }

  );

  // ==========================================
  // COMMAND HANDLER
  // ==========================================

  form.addEventListener(

    "submit",

    event => {

      event.preventDefault();

      const command = input.value

        .trim()

        .toLowerCase()

        .replace(/\s+/g, " ");

      input.value = "";

      if (!command) return;

      history.push(command);

      historyIndex = history.length;

      switch (command) {

        // ====================================
        // ABOUT DIVYANSH
        // ====================================

        case "whoami":

        case "about":

          print([

            "Divyansh Pathak",

            "",

            "Master's student at IISER Bhopal",

            "RPEI Lab",

            "",

            "Research interests:",

            "  - Multilingual NLP",

            "  - Mechanistic interpretability",

            "  - Cross-lingual knowledge",

            "  - Vision-Language-Action models",

            "",

            "Research assistant: Muffin"

          ].join("\\n"));

          break;

        // ====================================
        // WEBSITE NAVIGATION
        // ====================================

        case "publications":

        case "research":

        case "projects":

        case "contact":

          dialog.close();

          location.hash = command;

          break;

        // ====================================
        // EXTERNAL PROFILES
        // ====================================

        case "github":

          openProfile(
            "https://github.com/tituatgithub"
          );

          break;

        case "scholar":

          openProfile(
            "https://scholar.google.com/citations?user=8tBWFcUAAAAJ&hl=en"
          );

          break;

        case "acl":

        case "anthology":

          openProfile(
            "https://aclanthology.org/people/divyansh-pathak/"
          );

          break;

        case "linkedin":

          openProfile(
            "https://www.linkedin.com/in/divyansh-p-83a513332/"
          );

          break;

        case "cv":

        case "resume":

          openProfile("./cv.pdf");

          break;

        // ====================================
        // MUFFIN COMMANDS
        // ====================================

        case "muffin":

        case "about muffin":

        case "about-muffin":

        case "cat":

          aboutMuffin();

          break;

        case "muffin-stats":

        case "muffin stats":

          muffinStats();

          break;

        case "pet":

        case "pet-cat":

        case "pet muffin":

        case "pet-muffin":

          if (window.Muffin) {

            dialog.close();

            window.Muffin.pet();

          } else {

            print("Muffin is still loading.");

          }

          break;

        case "feed":

        case "feed muffin":

        case "feed-muffin":

        case "fish":

          if (window.Muffin) {

            dialog.close();

            window.Muffin.feed();

          } else {

            print("Muffin is still loading.");

          }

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

        case "meow":

          const replies = [

            "Meow!",

            "Mrrrp?",

            "Where is my fish?",

            "Have you finished your experiments?",

            "Your GPU is warm. I like it.",

            "I demand first authorship.",

            "My loss is low. My hunger is high.",

            "Please allocate more treats.",

            "I have achieved state-of-the-art napping."

          ];

          print(

            "Muffin: " +

            replies[

              Math.floor(

                Math.random() * replies.length

              )

            ]

          );

          break;

        // ====================================
        // THEME
        // ====================================

        case "theme":

          document.querySelector(

            ".theme-toggle"

          )?.click();

          print("Theme switched.");

          break;

        // ====================================
        // GENERAL COMMANDS
        // ====================================

        case "help":

          help();

          break;

        case "clear":

        case "cls":

          print("");

          break;

        case "exit":

          dialog.close();

          break;

        default:

          print(

            "Command not found: " +

            command +

            "\\nType help to see available commands."

          );

      }

    }

  );

})();

// END OF TERMINAL.JS
