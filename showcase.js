(() => {

  // ==========================================
  // PORTFOLIO CATALOGUE
  // ==========================================

  const catalog = [

    [
      "/publications/indicklar.html",
      "IndicKLAR"
    ],

    [
      "/publications/neither-here-nor-there.html",
      "Neither Here Nor There"
    ],

    [
      "/projects/codemix-as-a-bridge.html",
      "CodeMix as a Bridge"
    ],

    [
      "/projects/multilingual-vla.html",
      "Multilinguality in VLA Models"
    ],

    [
      "/projects/actionsic.html",
      "ActionSIC"
    ],

    [
      "/projects/muffin-tools.html",
      "Muffin Tools"
    ],

    [
      "/projects/indoml-datathon.html",
      "IndoML Datathon 2025"
    ],

    [
      "/projects/ecosphere-x.html",
      "EcoSphere X"
    ],

    [
      "/projects/road-safety.html",
      "National Road Safety Hackathon"
    ]

  ];

  const $ = selector =>
    document.querySelector(selector);

  const reduced = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // ==========================================
  // ILLUSTRATION HELPERS
  // ==========================================

  const gold = "#ffbf81";
  const mint = "#7be4da";
  const lilac = "#c1a5ff";

  function line(d) {

    return `
      <path
        class="connection"
        fill="none"
        stroke="#a396ed"
        stroke-width="2"
        d="${d}">
      </path>
    `;

  }

  function dot(x,y,r,c) {

    return `
      <circle
        cx="${x}"
        cy="${y}"
        r="${r}"
        fill="${c}">
      </circle>
    `;

  }

  function label(x,y,text,size=17) {

    return `
      <text
        x="${x}"
        y="${y}"
        fill="#fff6ed"
        font-size="${size}"
        font-family="system-ui,sans-serif"
        text-anchor="middle">

        ${text}

      </text>
    `;

  }

  function repeat(n,callback) {

    return Array.from(

      { length:n },

      (_,i) => callback(i)

    ).join("");

  }

  // ==========================================
  // GENERATE ORIGINAL PROJECT ARTWORK
  // ==========================================

  function draw(index) {

    let content = "";

    // ========================================
    // INDICKLAR
    // ========================================

    if (index === 0) {

      const scripts = [
        "द",
        "অ",
        "ಕ",
        "த",
        "A",
        "म"
      ];

      content = repeat(6,i => {

        const angle = i * Math.PI / 3;

        const x =
          180 + 113 * Math.cos(angle);

        const y =
          89 + 61 * Math.sin(angle);

        return (

          line(`M180 89L${x} ${y}`) +

          dot(x,y,21,"#48417a") +

          label(x,y+7,scripts[i],21)

        );

      });

      content += dot(180,89,25,gold);

      content += `
        <text
          x="180"
          y="98"
          text-anchor="middle"
          font-size="26"
          fill="#221634">?</text>
      `;

    }

    // ========================================
    // NEITHER HERE NOR THERE
    // ========================================

    if (index === 1) {

      content = line(
        "M90 108L180 45L270 108Z"
      );

      [gold,mint,lilac].forEach((colour,i) => {

        const x = 90 + i * 90;

        const y = i === 1 ? 45 : 108;

        content += repeat(21,k => {

          return dot(

            x + Math.sqrt(k) *
            7 * Math.cos(k * 2.4),

            y + Math.sqrt(k) *
            5 * Math.sin(k * 2.4),

            3.6,

            colour

          );

        });

        content += label(

          x,

          y + 44,

          ["EN","MIX","HI"][i],

          13

        );

      });

    }

    // ========================================
    // CODEMIX AS A BRIDGE
    // ========================================

    if (index === 2) {

      content = repeat(6,i => {

        return (

          line(`M${45+i*54} 29v120`) +

          repeat(5,j =>

            dot(
              45+i*54,
              39+j*25,
              5,
              "#635693"
            )

          )

        );

      });

      content += line(
        "M45 139L99 114L153 114L207 89L261 64L315 39"
      );

      content += repeat(6,i =>

        dot(
          45+i*54,
          [139,114,114,89,64,39][i],
          7,
          gold
        )

      );

    }

    // ========================================
    // MULTILINGUAL ROBOTICS
    // ========================================

    if (index === 3) {

      content = `

        <path
          d="M32 133H328"
          stroke="#a396ed"
          stroke-width="3"/>

        <path
          d="M180 20V57M168 71V56H192V71"
          stroke="#d3b9ff"
          stroke-width="6"
          stroke-linecap="round"
          fill="none"/>

        <ellipse
          cx="253"
          cy="125"
          rx="51"
          ry="8"
          fill="${mint}"/>

        <g class="bowl">

          <path
            d="
              M73 99
              Q78 127 107 126
              Q136 127 141 99Z
            "
            fill="#0a0b21"
            stroke="#ffce90"
            stroke-width="2"/>

          <ellipse
            cx="107"
            cy="99"
            rx="34"
            ry="5"
            fill="#555079"/>

        </g>

      `;

      content += label(
        180,
        106,
        "→",
        26
      );

    }

    // ========================================
    // ACTIONSIC
    // ========================================

    if (index === 4) {

      content = repeat(64,i =>

        dot(

          54 + 14 * (i % 8),

          39 + 14 * Math.floor(i / 8),

          5,

          [gold,lilac,mint][i % 3]

        )

      );

      content += label(
        191,
        96,
        "→",
        28
      );

      content += repeat(24,i =>

        dot(

          232 + 14 * (i % 6),

          66 + 14 * Math.floor(i / 6),

          5,

          [gold,lilac,mint][i % 3]

        )

      );

    }

    // ========================================
    // MUFFIN TOOLS
    // ========================================

    if (index === 5) {

      content = `

        <rect
          x="48"
          y="24"
          width="264"
          height="132"
          rx="12"
          fill="#393363"
          stroke="#8474c3"/>

      `;

      content += repeat(3,i =>

        dot(
          67+i*13,
          40,
          4,
          [gold,lilac,mint][i]
        )

      );

      content += line("M48 54H312");

      content += label(107,108,"CSV",23);

      content += label(180,108,"→",25);

      content += label(251,108,"{ JSON }",18);

    }

    // ========================================
    // INDOML DATATHON
    // ========================================

    if (index === 6) {

      content = label(
        180,
        34,
        "TSE recall",
        16
      );

      [43,76].forEach((value,i) => {

        content += `

          <rect
            x="48"
            y="${55+48*i}"
            width="${value*2.7}"
            height="24"
            rx="5"
            fill="${[lilac,mint][i]}"/>

        `;

        content += label(
          290,
          73+48*i,
          value+"%"
        );

      });

    }

    // ========================================
    // ECOSPHERE X
    // ========================================

    if (index === 7) {

      content = repeat(3,i => `

        <path
          class="eco-layer"
          d="M49 ${113-i*29}l130 -43 130 43 -130 43Z"
          stroke="${[mint,lilac,gold][i]}"
          fill="#29294e"
          stroke-width="2"/>

      `);

      content += line(
        "M106 56L183 36L230 67L164 85Z"
      );

      content += dot(106,56,6,mint);
      content += dot(183,36,6,gold);
      content += dot(230,67,6,lilac);

    }

    // ========================================
    // ROAD SAFETY
    // ========================================

    if (index === 8) {

      content = repeat(5,i =>

        line(`M${i*72} 160l78 -140`)

      );

      content += line(
        "M14 60H346M14 116H346"
      );

      content += `

        <path
          d="M22 116H168L201 60H335"
          fill="none"
          stroke="#ffbc82"
          stroke-width="5"
          stroke-linecap="round"/>

      `;

      content += dot(168,116,9,mint);

      content += dot(201,60,9,gold);

    }

    // Decorative stars

    const stars = repeat(42,i => `

      <circle
        class="twinkle"
        cx="${(i*103)%360}"
        cy="${(i*i*17)%179}"
        r="1"
        fill="#8476b7"
        style="animation-delay:-${i%5}s"/>

    `);

    return `

      <svg
        viewBox="0 0 360 180"
        aria-hidden="true">

        ${stars}

        <g class="glint">

          ${content}

        </g>

      </svg>

    `;

  }

  // ==========================================
  // HOMEPAGE ILLUSTRATIONS
  // ==========================================

  document.querySelectorAll(
    "[data-art]"
  ).forEach(element => {

    element.innerHTML = draw(
      Number(element.dataset.art)
    );

  });

  // ==========================================
  // BIBTEX REFERENCES
  // ==========================================

  const citations = {

    indicklar: `@inproceedings{mazumder2026indicklar,
  title = {{Evaluating Cross-lingual Knowledge Consistency in Code-Mixed vis-a-vis Indian Languages using IndicKLAR}},
  author = {Debajyoti Mazumder and Divyansh Pathak and Prashant Kodali and Aditya Joshi and Akshay Agarwal and Jasabanta Patro},
  booktitle = {Findings of the Association for Computational Linguistics: EMNLP 2026},
  year = {2026},
  url = {https://aclanthology.org/2026.findings-emnlp.1655/}
}`,

    neither: `@inproceedings{mazumder2026neither,
  title = {{Neither Here Nor There: Cross-Lingual Representation Dynamics of Code-Mixed Text — A Hindi–English Case Study}},
  author = {Debajyoti Mazumder and Divyansh Pathak and Prashant Kodali and Jasabanta Patro},
  booktitle = {Findings of the Association for Computational Linguistics: EMNLP 2026},
  year = {2026},
  url = {https://aclanthology.org/2026.findings-emnlp.1748/}
}`

  };

  document.querySelectorAll(
    "[data-cite]"
  ).forEach(button => {

    button.addEventListener(
      "click",
      async () => {

        const citation =
          citations[button.dataset.cite];

        if (!citation) return;

        try {

          await navigator.clipboard.writeText(
            citation
          );

          button.textContent = "Copied ✓";

          setTimeout(() => {

            button.textContent = "Copy BibTeX";

          },1800);

        } catch {

          window.prompt(
            "Copy this BibTeX entry",
            citation
          );

        }

      }
    );

  });

  // ==========================================
  // ARTICLE ENHANCEMENTS
  // ==========================================

  // ==========================================
  // ADDITIONAL PORTFOLIO PROJECTS
  // ==========================================

  const additions = [

    // ========================================
    // T2 & BAYMAX
    // ========================================

    {
      slug: "t2-baymax",

      title: "T2 & Baymax 3.0",

      topic: "Conversational AI",

      summary:
        "Two ways to give a chatbot a personality, from handwritten replies to a persona prompt for Llama 3.2.",

      tags:
        "titu bot chatbot pytorch llama gradio persona nlp conversational ai",

      art: `

        <path
          fill="${mint}"
          d="
            M52 36
            h152
            q14 0 14 14
            v40
            q0 14-14 14
            H102
            l-28 21
            v-21
            H52
            q-14 0-14-14
            V50
            q0-14 14-14
          "/>

        <path
          fill="${lilac}"
          d="
            M155 78
            h151
            q14 0 14 14
            v35
            q0 14-14 14
            h-19
            v20
            l-28-20
            H155
            q-14 0-14-14
            V92
            q0-14 14-14
          "/>

        <path
          d="M65 58h114 M65 80h50"
          stroke="#244358"
          stroke-width="7"
          stroke-linecap="round"/>

        ${repeat(3, i =>

          dot(
            205 + i * 26,
            110,
            6,
            "#392d60"
          )

        )}

      `,

      options: [

        [
          "Baymax 3.0",

          "Write a greeting and a set of possible replies. The bot picks from replies associated with the predicted intent."
        ],

        [
          "T2",

          "Describe the character in a prompt. Llama generates a fresh reply in that voice."
        ]

      ],

      note:
        "Compare the two chatbot designs. No language model runs on this page."

    },

    // ========================================
    // DATA GUARDIAN
    // ========================================

    {

      slug: "data-guardian",

      title: "Data Guardian",

      topic: "Browser privacy",

      summary:
        "A Chrome extension that explains which tracking signals contributed to a page’s privacy rating.",

      tags:
        "extension trackers easyprivacy disconnect chrome mcp gradio privacy",

      art: `

        <rect
          x="48"
          y="27"
          width="232"
          height="126"
          rx="13"
          fill="#302952"
          stroke="${lilac}"
          stroke-width="2"/>

        ${repeat(3, i =>

          dot(
            66 + 14 * i,
            43,
            4,
            [gold, lilac, mint][i]
          )

        )}

        ${repeat(3, i => `

          <rect
            x="70"
            y="${69 + i * 26}"
            width="${109 - i * 17}"
            height="7"
            rx="3"
            fill="${lilac}"/>

        `)}

        <path
          d="
            M254 48
            l51 17
            q0 69-51 94
            -51-25-51-94
            Z
          "
          fill="${mint}"/>

        <path
          d="M230 100l17 17 32-36"
          fill="none"
          stroke="#19394c"
          stroke-width="8"
          stroke-linecap="round"
          stroke-linejoin="round"/>

      `,

      options: [

        [
          "Domain match",

          "A requested domain appears on a tracker list. This identifies a possible tracker."
        ],

        [
          "Page signal",

          "A tiny embedded image may be a tracking pixel. Its size alone cannot establish its purpose."
        ]

      ],

      note:
        "Illustrative signals only. This page does not scan your browser."

    },

    // ========================================
    // FIRSTSTEPS AI
    // ========================================

    {

      slug: "firststeps-ai",

      title: "FirstSteps AI",

      topic: "Multimodal learning · Team Muffin",

      summary:
        "A research prototype that pairs infant cry audio or a skin photo with a specialist classifier and MedGemma.",

      tags:
        "firststeps-ai first steps baby audio image resnet18 medgemma healthcare computer vision",

      art: `

        ${repeat(15, i => {

          const h =
            9 +
            Math.abs(
              Math.sin(i * .73)
            ) *
            Math.min(i, 14 - i) * 12;

          return `

            <rect
              x="${31 + 7 * i}"
              y="${90 - h / 2}"
              width="4"
              height="${h}"
              rx="2"
              fill="${mint}"/>

          `;

        })}

        ${line("M139 90H223")}

        ${dot(181, 90, 15, gold)}

        <rect
          x="226"
          y="48"
          width="99"
          height="84"
          rx="12"
          stroke="${lilac}"
          stroke-width="3"
          fill="#322950"/>

        ${dot(299, 69, 9, gold)}

        <path
          d="
            M235 121
            l28-43
            21 29
            12-14
            21 28
            Z
          "
          fill="${lilac}"/>

      `,

      options: [

        [
          "Cry audio",

          "A mel spectrogram feeds the cry classifiers. MedGemma receives a waveform plot, audio features and class probabilities."
        ],

        [
          "Skin photo",

          "A ResNet18 classifier estimates probabilities across seven categories. MedGemma receives the photo and those estimates."
        ]

      ],

      note:
        "Research prototype only. No uploads or medical assessments here."

    }

  ];

  // ==========================================
  // REGISTER THE NEW PROJECTS
  // ==========================================

  const firstNew = catalog.length;

  const gallery = $("#projects .gallery");

  additions.forEach((p, i) => {

    const url =
      "/projects/" + p.slug + ".html";

    catalog.push([url, p.title]);

    // Shared illustration for gallery and article

    p.cover = `

      <svg
        viewBox="0 0 360 180"
        aria-hidden="true">

        <g class="glint">

          ${p.art}

        </g>

      </svg>

    `;

    // Only add cards on the homepage

    if (!gallery) return;

    gallery.insertAdjacentHTML(

      "beforeend",

      `

      <article class="entry">

        <a
          class="cover-link"
          href="${url}"
          aria-label="Open ${p.title}">

          <div
            class="plate"
            aria-hidden="true">

            ${p.cover}

          </div>

        </a>

        <p class="venue">

          ${p.topic}

        </p>

        <h3
          style="view-transition-name:post-${p.slug}">

          <a href="${url}">

            ${p.title}

          </a>

        </h3>

        <p>

          ${p.summary}

        </p>

        <div class="links">

          <a href="${url}">

            Read more →

          </a>

        </div>

      </article>

      `

    );

  });

  // ==========================================
  // SEARCH AND INTERACTIVE ARTICLE DEMOS
  // ==========================================

  queueMicrotask(() => {

    // Add keywords to the existing search

    additions.forEach((p, i) => {

      keywords[firstNew + i] = p.tags;

    });

    const p = additions[index - firstNew];

    const demo =
      article?.querySelector(".demo");

    if (!p || !demo) return;

    // Replace the empty illustration with
    // the corresponding project artwork

    demo.querySelector(".plate").innerHTML =
      p.cover;

    demo.querySelector("small").textContent =
      p.note;

    const group =
      demo.querySelector(".choices");

    // Create interactive choices

    for (const [
      labelText,
      explanation
    ] of p.options) {

      const btn =
        document.createElement("button");

      btn.type = "button";

      btn.textContent = labelText;

      btn.onclick = () => {

        for (const b of group.children) {

          b.setAttribute(

            "aria-pressed",

            String(b === btn)

          );

        }

        demo.querySelector(
          "output"
        ).textContent = explanation;

      };

      group.append(btn);

    }

    // Select the first option automatically

    group.firstElementChild.click();

  });

  // ==========================================
  // END OF ADDITIONAL PORTFOLIO PROJECTS
  // ==========================================

  const index = catalog.findIndex(

    ([url]) => location.pathname === url

  );

  const article = $(".project-article");

  if (article && index >= 0) {

    const header =
      article.querySelector("header");

    const words = article.innerText
      .trim()
      .split(/\s+/)
      .length;

    const minutes = Math.max(
      1,
      Math.ceil(words / 210)
    );

    header.insertAdjacentHTML(

      "afterend",

      `<span class="minutes">
        ${minutes} min read
      </span>`

    );

    // Add an interactive cover to existing
    // project pages automatically.

    if (index >= 2) {

      header.nextElementSibling.insertAdjacentHTML(

        "afterend",

        '<div class="demo"></div>'

      );

    }

    // ========================================
    // PREVIOUS AND NEXT ARTICLES
    // ========================================

    const previous = catalog[

      (index + catalog.length - 1) %
      catalog.length

    ];

    const next = catalog[

      (index + 1) % catalog.length

    ];

    article.insertAdjacentHTML(

      "beforeend",

      `

      <div class="bookend">

        <a href="${previous[0]}">
          ← ${previous[1]}
        </a>

        <a href="${next[0]}">
          ${next[1]} →
        </a>

      </div>

      `

    );

    const demo = article.querySelector(".demo");

    if (demo) {

      demo.innerHTML = `

        <div class="plate">

          ${draw(index)}

        </div>

        <div class="choices"></div>

        <output aria-live="polite"></output>

        <small></small>

      `;

      const choices =
        demo.querySelector(".choices");

      const output =
        demo.querySelector("output");

      const note =
        demo.querySelector("small");

      // ======================================
      // INTERACTIVE TAB GENERATOR
      // ======================================

      function tabs(labels,values) {

        labels.forEach((text,k) => {

          const button =
            document.createElement("button");

          button.type = "button";

          button.textContent = text;

          button.onclick = () => {

            for (const item of choices.children) {

              item.setAttribute(

                "aria-pressed",

                String(item === button)

              );

            }

            output.innerHTML = values[k];

            demo.classList.remove("go");

          };

          choices.append(button);

        });

        choices.firstElementChild.click();

      }

      // ======================================
      // LANGUAGE DEMONSTRATIONS
      // ======================================

      if ([0,1,3].includes(index)) {

        const examples = {

          0: [

            "What is the capital of India?",

            "भारत की राजधानी क्या है?",

            "India ki capital kya hai?"

          ],

          1: [

            "I enjoyed the <mark>book</mark>.",

            "मुझे <mark>किताब</mark> पसंद आई।",

            "Mujhe <mark>book</mark> pasand aayi."

          ],

          3: [

            "Put the bowl on the plate.",

            "कटोरी को प्लेट पर रखो।",

            "Bowl ko plate par rakho."

          ]

        };

        tabs(

          ["English","Hindi","Hinglish"],

          examples[index]

        );

        if (index === 0) {

          note.textContent =
            "Illustrative examples. The expected " +
            "answer remains New Delhi in all three cases.";

        }

        if (index === 1) {

          note.textContent =
            "The highlighted noun retains its meaning. " +
            "The clusters are conceptual illustrations, " +
            "not measured embeddings.";

        }

        if (index === 3) {

          note.textContent =
            "Illustrative manipulation task. " +
            "This is not an experimental policy rollout.";

          const run =
            document.createElement("button");

          run.type = "button";

          run.textContent = "Move bowl ↔";

          run.onclick = () => {

            demo.classList.toggle("go");

          };

          demo.append(run);

        }

      }

      // ======================================
      // ACTIONSIC AND CODEMIX SLIDERS
      // ======================================

      else if (index === 4 || index === 2) {

        const bits = index === 4;

        choices.innerHTML = bits

          ? `

            <label>

              Bits per weight

              <input
                type="range"
                min="2"
                max="16"
                step="1"
                value="3">

            </label>

          `

          : `

            <label>

              Illustrative model layer

              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value="1">

            </label>

          `;

        const slider =
          choices.querySelector("input");

        slider.oninput = () => {

          const value = Number(slider.value);

          if (bits) {

            const storage =
              (7 * value / 8).toFixed(3);

            output.textContent =

              value +

              " bits per weight → " +

              storage +

              " GB";

          } else {

            const ranks = [5,4,4,3,2,1];

            output.textContent =

              "Layer " +

              value +

              " · Example answer rank " +

              ranks[value-1];

            demo.querySelectorAll(

              "circle[fill='#ffbf81']"

            ).forEach((circle,i) => {

              circle.setAttribute(

                "r",

                i === value-1 ? 11 : 5

              );

            });

          }

        };

        slider.oninput();

        note.textContent = bits

          ? "Theoretical storage for exactly seven billion weights, excluding metadata and runtime memory."

          : "Synthetic ranks for illustration. Lower token rank indicates a higher-ranked answer.";

      }

      // ======================================
      // MUFFIN TOOLS
      // ======================================

      else if (index === 5) {

        output.textContent =
          "Convert, clean and visualize data " +
          "directly in your browser.";

        note.innerHTML = `

          <a
            class="read-link"
            href="https://muffin-tools.pages.dev/">

            Open Muffin Tools ↗

          </a>

        `;

      }

      // ======================================
      // INDOML
      // ======================================

      else if (index === 6) {

        tabs(

          ["Earlier recall","Later recall"],

          [

            "43% of TSE cases identified",

            "76% of TSE cases identified"

          ]

        );

        note.textContent =
          "Reported improvement of 33 percentage points.";

      }

      // ======================================
      // ECOSPHERE X
      // ======================================

      else if (index === 7) {

        tabs(

          ["Imagery","Indices","Records"],

          [

            "Satellite imagery provides spatial context.",

            "Environmental indices describe local conditions.",

            "Geospatial records connect observations to cities."

          ]

        );

        function selectLayer(selected) {

          demo.querySelectorAll(

            ".eco-layer"

          ).forEach((layer,i) => {

            layer.style.opacity =
              i === selected ? 1 : .25;

            layer.style.transition =
              "opacity .35s ease";

          });

        }

        choices.addEventListener(

          "click",

          event => {

            const selected = [

              ...choices.children

            ].indexOf(event.target);

            if (selected >= 0) {

              selectLayer(selected);

            }

          }

        );

        selectLayer(0);

        note.textContent =
          "Conceptual data layers. Select one to isolate it.";

      }

      // ======================================
      // ROAD SAFETY
      // ======================================

      else if (index === 8) {

        tabs(

          ["West junction","East junction"],

          [

            "Example record: Rain reduced visibility at the junction.",

            "Example record: A parked vehicle obscured the turn."

          ]

        );

        note.textContent =
          "Fictional records and road layout for illustration.";

      }

    }

  }

  // ==========================================
  // SEARCH THE PORTFOLIO
  // ==========================================

  const search = document.createElement(
    "dialog"
  );

  search.className = "booksearch";

  search.setAttribute(
    "aria-label",
    "Search the portfolio"
  );

  search.innerHTML = `

    <button type="button">
      Close ×
    </button>

    <label>

      Search the portfolio

      <input
        type="search"
        placeholder="Try robotics, Hindi, ActionSIC..."
        autofocus>

    </label>

    <div></div>

  `;

  document.body.append(search);

  const field = search.querySelector("input");

  const results = search.querySelector("div");

  const keywords = [

    "benchmark indian languages factual recall",

    "hindi english representation multilingual",

    "thesis logit lens interpretability",

    "robotics vla multilingual openvla",

    "quantization robotics compression",

    "csv pdf browser tools",

    "ai tutor classification",

    "environment climate satellite",

    "crash reports retrieval"

  ];

  function filterResults() {

    results.replaceChildren();

    catalog.forEach(([url,title],i) => {

      const searchable =
        (title+" "+keywords[i]).toLowerCase();

      const query =
        field.value.trim().toLowerCase();

      if (!searchable.includes(query)) return;

      const link =
        document.createElement("a");

      link.href = url;

      link.textContent = title;

      results.append(link);

    });

    if (!results.children.length) {

      results.textContent =
        "No matches. Try another topic.";

    }

  }

  function openSearch() {

    field.value = "";

    filterResults();

    search.showModal();

    field.focus();

  }

  field.oninput = filterResults;

  field.onkeydown = event => {

    if (event.key === "Enter") {

      results.querySelector("a")?.click();

    }

  };

  search.querySelector("button").onclick =
    () => search.close();

  const trigger = $("[data-search]");

  if (trigger) {

    trigger.hidden = false;

    trigger.onclick = openSearch;

  }

  document.addEventListener(

    "keydown",

    event => {

      if (

        event.key !== "/" ||

        event.ctrlKey ||

        event.metaKey ||

        event.altKey ||

        event.target.isContentEditable ||

        event.target.closest(
          "input,textarea,select,dialog"
        ) ||

        $("dialog[open]")

      ) return;

      event.preventDefault();

      openSearch();

    }

  );

  // ==========================================
  // RESEARCH TIMELINE
  // ==========================================

  const journey = $(".journey");

  if (journey) {

    function updateTimeline() {

      const bounds =
        journey.getBoundingClientRect();

      const length = Math.max(

        0,

        Math.min(

          bounds.height,

          innerHeight * .78 - bounds.top

        )

      );

      journey.style.setProperty(
        "--trace",
        length+"px"
      );

    }

    window.addEventListener(

      "scroll",

      updateTimeline,

      { passive:true }

    );

    window.addEventListener(
      "resize",
      updateTimeline
    );

    updateTimeline();

  }

  // ==========================================
  // INTERACTIVE FOOTER BOAT
  // ==========================================

  const boat = $(".shore button");

  if (boat) {

    boat.hidden = false;

    let voyage;

    boat.onclick = () => {

      if (reduced.matches) {

        boat.textContent =
          boat.textContent === "⛵"
            ? "⚓"
            : "⛵";

        return;

      }

      voyage?.cancel();

      voyage = boat.animate(

        [

          {
            transform: "translate(0,0)"
          },

          {
            transform:
              "translate(18vw,-6px) rotate(6deg)"
          },

          {
            transform:
              "translate(34vw,3px)"
          }

        ],

        {

          duration: 3600,

          direction: "alternate",

          iterations: 2,

          easing: "ease-in-out"

        }

      );

    };

  }

})();

// END OF SHOWCASE.JS
