(() => {

  const laptop =
    document.querySelector(".laptop");

  if (!laptop) return;

  // ========================================
  // CREATE TERMINAL
  // ========================================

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
        whoami · publications · research ·
        projects · contact · pet-cat ·
        help · clear · exit
      </p>

      <output aria-live="polite"></output>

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

  // ========================================
  // OPEN AND CLOSE
  // ========================================

  laptop.addEventListener(
    "click",
    () => {

      dialog.showModal();

      input.focus();

    }
  );

  closeButton.addEventListener(
    "click",
    () => {

      dialog.close();

    }
  );

  // ========================================
  // COMMANDS
  // ========================================

  form.addEventListener(
    "submit",
    event => {

      event.preventDefault();

      const command = input.value
        .trim()
        .toLowerCase();

      input.value = "";

      if (!command) return;

      switch (command) {

        case "whoami":

          output.textContent =
            "Divyansh Pathak · Master’s student · " +
            "IISER Bhopal · RPEI Lab";

          break;

        case "publications":
        case "research":
        case "projects":
        case "contact":

          dialog.close();

          location.hash = command;

          break;

        case "pet-cat":

          dialog.close();

          document.querySelector(".cat")?.click();

          break;

        case "help":

          output.textContent =
            "Available commands: whoami, " +
            "publications, research, projects, " +
            "contact, pet-cat, help, clear, exit.";

          break;

        case "clear":

          output.textContent = "";

          break;

        case "exit":

          dialog.close();

          break;

        default:

          output.textContent =
            "Command not found. Type help.";

      }

    }
  );

})();

// END OF TERMINAL.JS
