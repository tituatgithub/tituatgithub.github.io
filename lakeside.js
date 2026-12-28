(() => {

  const $ = s => document.querySelector(s);

  const reduced = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // ==========================================
  // STYLING
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `

    .site-footer .wrap {
      padding-bottom: 7rem;
    }

    .contact {
      max-width: 45rem;
    }

    .contact h3 {
      margin-bottom: 1.2rem;
    }

    .contact .links {
      padding-block: 1rem;
      overflow-wrap: anywhere;
    }

    #lake {
      display: grid;
      place-items: center;
      height: clamp(220px,24vw,340px);
      background:
        linear-gradient(var(--paper),transparent 45%),
        linear-gradient(
          #887ca7,
          #f4bf9e 47%,
          #787994 48%,
          #2b365d
        );
    }

    [data-theme=dark] #lake {
      background:
        linear-gradient(var(--paper),transparent 45%),
        linear-gradient(
          #191334,
          #705589 47%,
          #443e77 48%,
          #10132f
        );
    }

    #lake > svg,
    .air {
      position:absolute;
      inset:0;
      width:100%;
      height:100%;
      pointer-events:none;
    }

    #lake button {
      position:relative;
      left:auto;
      top:auto;
      animation:none;
      color:white;
      font:600 16px system-ui;
      display:grid;
      justify-items:center;
      gap:6px;
      margin-top:45px;
    }

    #lake button span {
      background:#201c41;
      padding:10px 20px;
      border:1px solid #ffdaaa;
      border-radius:30px;
    }

    #lake button:hover span {
      background:#553872;
    }

    #lake button svg {
      filter:drop-shadow(0 4px 6px #17143366);
    }

    #voyage {
      padding:0;
      border:1px solid #8884a9;
      border-radius:20px;
      background:#10122c;
      width:min(94vw,620px);
      max-height:94dvh;
    }

    #voyage::backdrop {
      background:#07071dd9;
      backdrop-filter:blur(5px);
    }

    #voyage iframe {
      display:block;
      border:0;
      width:100%;
      height:min(770px,92dvh);
    }

    .air {
      z-index:1;
      overflow:hidden;
    }

    .air i {
      position:absolute;
      display:block;
      font-style:normal;
    }

    .air .nightOnly {
      display:none;
    }

    [data-theme=dark] .air .nightOnly {
      display:block;
    }

    [data-theme=dark] .air .dayOnly {
      display:none;
    }

    .journey .cover-link {
      max-width:32rem;
      margin-block:1.25rem;
    }

    @media(prefers-reduced-motion:no-preference){

      #lake button svg {
        animation:sail 3s ease-in-out infinite alternate;
      }

      @keyframes sail {

        from {
          transform:translate(-8px,2px) rotate(-3deg);
        }

        to {
          transform:translate(8px,-5px) rotate(3deg);
        }

      }

    }

  `;

  document.head.append(style);

  // ==========================================
  // BACK TO TOP FIX
  // ==========================================

  document.querySelectorAll(
    'a[href="#top"]'
  ).forEach(link => {

    link.addEventListener("click", event => {

      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      event.preventDefault();

      history.replaceState(null,"","#top");

      $(".brand")?.focus({
        preventScroll:true
      });

      window.scrollTo({
        top:0,
        behavior:reduced.matches?"instant":"smooth"
      });

    });

  });

  // ==========================================
  // CONTACT
  // ==========================================

  const contact = $("#contact .contact");

  if (contact) {

    contact.innerHTML = `

      <h3>Let's talk language.</h3>

      <p>
        I’m currently pursuing a BS–MS in Data Science
        and Engineering at IISER Bhopal, advised by
        Dr. Sundaram Muthu at the RPEI Lab.
      </p>

      <p>
        My interests lie in language modelling,
        mechanistic interpretability, multilingual
        and social NLP. I’m curious about how language
        models acquire, represent and retrieve knowledge,
        and how their internal representations change
        across languages, personas and social contexts.
      </p>

      <p>
        I’m also interested in code-mixing, low-resource
        languages, persona-driven language models and
        how linguistic and cultural diversity shapes
        model behaviour. My master's research extends
        some of these questions to vision–language–action
        models.
      </p>

      <p>
        If you're working on similar problems, have
        an interesting research question, want to
        collaborate, or simply want to discuss a paper
        you found exciting, I’d love to hear from you.
      </p>

      <div class="links">

        <a href="mailto:divyansh22@iiserb.ac.in">
          divyansh22@iiserb.ac.in
        </a>

        <a href="https://www.linkedin.com/in/divyansh-p-83a513332/">
          LinkedIn ↗
        </a>

        <a href="https://github.com/tituatgithub">
          GitHub ↗
        </a>

        <a href="https://scholar.google.com/citations?user=8tBWFcUAAAAJ&amp;hl=en">
          Google Scholar ↗
        </a>

        <a href="https://aclanthology.org/people/divyansh-pathak/">
          ACL Anthology ↗
        </a>

      </div>

    `;

  }

  // ==========================================
  // MUFFIN'S LAKE
  // ==========================================

  const shore = $(".shore");

  if (shore) {

    shore.id = "lake";

    shore.innerHTML = `

      <svg
        viewBox="0 0 1000 240"
        preserveAspectRatio="none"
        aria-hidden="true">

        <circle
          cx="720" cy="77" r="24"
          fill="#ffdfa5"/>

        <path
          fill="#463e6c"
          d="M0 110L120 68 254 99 390 83
             560 111 648 86 765 108 866 61
             1000 93V116H0Z"/>

        <path
          fill="#272849"
          d="M0 88L234 115 300 117H0Z
             M1000 69L800 116H1000Z"/>

        ${Array.from({length:90},(_,i)=>`

          <rect
            x="${i%3?i*137%1000:680+i%54}"
            y="${119+i*47%120}"
            width="${9+i%46}"
            height="1.4"
            fill="${i%3?'#a1dcd552':'#ffda9999'}"/>

        `).join("")}

      </svg>

      <button
        type="button"
        aria-haspopup="dialog">

        <svg
          width="135"
          height="98"
          viewBox="0 0 135 98"
          aria-hidden="true">

          <path
            fill="#fff1ce"
            d="M62 7Q51 37 15 67H62Z"/>

          <path
            fill="#eb98aa"
            d="M67 21L105 65H67Z"/>

          <path
            fill="#ffc667"
            d="M62 4L93 11 62 18Z"/>

          <path
            fill="#18152f"
            d="M91 75V48L100 55H110L119 48V75Z"/>

          <path
            stroke="#ffd483"
            stroke-width="4"
            d="M98 63h4m7 0h4"/>

          <path
            fill="#ed995a"
            d="M4 72H131L110 89H28Z"/>

          <path
            stroke="#fff3cc"
            stroke-width="3"
            d="M6 73H130M19 94H122"/>

        </svg>

        <span>Play Muffin’s Lake →</span>

      </button>

    `;

    const dialog = document.createElement("dialog");

    dialog.id = "voyage";

    dialog.setAttribute(
      "aria-label",
      "Muffin's Lake"
    );

    document.body.append(dialog);

    shore.querySelector("button").onclick = () => {

      dialog.innerHTML = `
        <iframe
          title="Muffin's Lake"
          src="/moonlake.html">
        </iframe>
      `;

      dialog.showModal();

      dialog.querySelector("iframe").onload = () => {
        dialog.querySelector("iframe")
          ?.contentWindow.focus();
      };

    };

    dialog.onclick = event => {
      if(event.target===dialog)dialog.close();
    };

    dialog.onclose = () => dialog.replaceChildren();

    window.addEventListener("message",event=>{

      if(
        event.origin===location.origin &&
        event.source===dialog.querySelector(
          "iframe"
        )?.contentWindow &&
        event.data==="closeMoonlake"
      ){
        dialog.close();
      }

    });

  }

  // ==========================================
  // LIVING LANDSCAPE
  // ==========================================

  const scene = $(".scene");

  if(scene && !reduced.matches){

    const air=document.createElement("div");

    air.className="air";

    air.setAttribute("aria-hidden","true");

    scene.append(air);

    function drift(kind,x,y,style,text,frames,ms){

      const a=document.createElement("i");

      a.className=kind;
      a.textContent=text;

      a.style.cssText=
        "left:"+x+"%;top:"+y+"%;"+style;

      air.append(a);

      a.animate(frames,{
        duration:ms,
        iterations:Infinity,
        direction:"alternate",
        delay:-Math.random()*ms,
        easing:"ease-in-out"
      });

    }

    // Clouds

    drift(
      "",52,14,
      "width:19%;height:6%;border-radius:100%;background:#ffded521;filter:blur(10px)",
      "",
      [
        {transform:"translateX(-12%)"},
        {transform:"translateX(40%)"}
      ],
      26000
    );

    // Water reflections and windows

    for(let i=0;i<22;i++){

      drift(
        "",
        61+i*13%18,
        53+i*7%15,
        "height:1px;width:1.3%;background:#ffda95",
        "",
        [
          {opacity:0},
          {opacity:.58,transform:"translateX(9px)"}
        ],
        1400+i*66
      );

      drift(
        "nightOnly",
        61+i*7%23,
        45+i*3%5,
        "width:2px;height:3px;background:#ffd387;box-shadow:0 0 5px gold",
        "",
        [
          {opacity:0},
          {opacity:.8}
        ],
        4100+i*200
      );

    }

    // Leaves

    for(let i=0;i<4;i++){

      drift(
        "",
        90+i*2,
        3+i*3,
        "width:11px;height:23px;background:#78884499;border-radius:100% 0;transform-origin:top",
        "",
        [
          {transform:"rotate(8deg)"},
          {transform:"rotate(36deg)"}
        ],
        2200+i*230
      );

    }

    // Birds

    for(let i=0;i<3;i++){

      drift(
        "dayOnly",
        55+i*2,
        21+i%2*2,
        "width:17px;height:8px;background:#473950;clip-path:polygon(0 0,42% 35%,50% 60%,58% 35%,100% 0,64% 58%,50% 100%,36% 58%)",
        "",
        [
          {opacity:0},
          {opacity:.8,offset:.15},
          {opacity:0,transform:"translate(22vw,-45px)"}
        ],
        18000
      );

    }

    // Butterfly

    drift(
      "dayOnly",53,68,
      "font-size:16px",
      "🦋",
      [
        {transform:"translateY(8px) rotate(-15deg)"},
        {transform:"translate(38px,-26px) rotate(18deg)"}
      ],
      3100
    );

    function sync(){

      const bounds=scene.getBoundingClientRect();

      air.getAnimations({subtree:true}).forEach(a=>{

        if(
          reduced.matches||
          document.hidden||
          bounds.bottom<=0||
          bounds.top>=innerHeight
        ){
          a.pause();
        }else{
          a.play();
        }

      });

    }

    document.addEventListener("visibilitychange",sync);

    new IntersectionObserver(sync).observe(scene);

  }

  // ==========================================
  // MUFFIN MEMORY
  // ==========================================

  const m=window.Muffin;

  if(m){

    let greeting="Oh, a new human!";

    try{

      if(localStorage.getItem("muffin.met")){
        greeting="You're back!";
      }

      localStorage.setItem("muffin.met","1");

      if(sessionStorage.getItem("muffin.hello")){
        greeting="";
      }

      sessionStorage.setItem("muffin.hello","1");

    }catch{}

    const hour=new Date().getHours();

    if(greeting&&(hour>=23||hour<5)){
      greeting="You should probably sleep too.";
    }

    if(location.pathname.includes("muffin-tools")){
      greeting="Hey, that's my name!";
    }

    if(/firststeps-ai|ecosphere-x/.test(location.pathname)){
      greeting="I supervised this one.";
    }

    if(greeting){
      setTimeout(()=>{
        if(!$("dialog[open]"))m.say(greeting);
      },1250);
    }

    let previous=m.stats();

    document.addEventListener("click",()=>{

      const s=m.stats();

      if(s.pets!==previous.pets){

        if(s.pets===10){
          m.say("I could get used to this.");
        }

        if(s.pets===25){
          m.say("We're friends now!");
        }

      }

      if(
        s.treats!==previous.treats&&
        s.treats===5
      ){
        m.say("You understand me.");
      }

      previous=s;

    });

  }

  // ==========================================
  // MULTILINGUAL TERMINAL
  // ==========================================

  const desk=$("#desk");

  if(desk){

    const output=desk.querySelector(".terminal-output");

    const input=desk.querySelector("input");

    const greetings=[

      ["en","English","Hello, friend!"],
      ["hi","Hindi","नमस्ते, दोस्त!"],
      ["as","Assamese","নমস্কাৰ, বন্ধু!"],
      ["bn","Bengali","নমস্কার, বন্ধু!"],
      ["ta","Tamil","வணக்கம், நண்பா!"],
      ["gu","Gujarati","નમસ્તે, મિત્ર!"],
      ["kn","Kannada","ನಮಸ್ಕಾರ, ಗೆಳೆಯ!"]

    ];

    function languages(){

      output.innerHTML="<strong>$ languages</strong>";

      greetings.forEach(([code,name,phrase],i)=>{

        const row=document.createElement("div");

        row.style.cssText=
          "display:grid;grid-template-columns:95px 1fr;gap:12px;padding:8px 0";

        const label=document.createElement("strong");

        label.textContent=name;

        const message=document.createElement("span");

        message.lang=code;
        message.textContent=phrase;
        message.style.fontFamily="system-ui,sans-serif";

        row.append(label,message);

        output.append(row);

        if(!reduced.matches){

          row.animate(
            [
              {opacity:0,transform:"translateY(9px)"},
              {opacity:1,transform:"translateY(0)"}
            ],
            {
              duration:320,
              delay:i*150,
              fill:"backwards"
            }
          );

        }

      });

      input.value="";

      output.scrollIntoView({
        block:"nearest"
      });

      input.focus({
        preventScroll:true
      });

    }

    const button=document.createElement("button");

    button.className="cmd";
    button.type="button";
    button.textContent="languages";
    button.onclick=languages;

    desk.querySelector(".commands")?.append(button);

    desk.addEventListener("submit",event=>{

      if(input.value.trim().toLowerCase()==="languages"){

        event.preventDefault();
        event.stopPropagation();

        languages();

      }

    },true);

    new MutationObserver(()=>{

      output.querySelectorAll("span").forEach(el=>{

        if(
          el.textContent.trim()===
          "Multilingual NLP, interpretability and VLA models"
        ){

          el.textContent=
            "Language modelling, mechanistic interpretability, social NLP, personas and multilingual VLA models";

        }

      });

      if(
        output.textContent.includes("Current research")&&
        !output.querySelector(".lang-help")
      ){

        const line=document.createElement("p");

        line.className="lang-help";
        line.textContent="languages — Greetings in seven languages";

        output.append(line);

      }

    }).observe(output,{childList:true});

  }

  // ==========================================
  // PROJECT ANIMATIONS
  // ==========================================

  document.querySelectorAll(".entry").forEach(card=>{

    const href=card.querySelector("h3 a")?.pathname||"";

    let art=card.querySelector(".glint");

    if(
      !art&&
      /codemix-as-a-bridge|multilingual-vla/.test(href)
    ){

      const robot=href.includes("multilingual");

      const link=document.createElement("a");

      link.href=href;
      link.className="cover-link";

      link.setAttribute(
        "aria-label",
        "Open "+card.querySelector("h3").textContent.trim()
      );

      link.innerHTML=`

        <div class="plate">

          <svg
            viewBox="0 0 360 112"
            aria-hidden="true">

            <g class="glint">

              ${robot?

              `<path
                d="M35 91H325"
                stroke="#c1a5ff"/>

              <g>

                <path
                  d="M107 5V48M88 65V48H126V65"
                  stroke="#7be4da"
                  stroke-width="6"
                  fill="none"/>

                <path
                  d="M80 66Q107 114 134 66Z"
                  fill="#ffbf81"/>

              </g>

              <ellipse
                cx="250" cy="92"
                rx="40" ry="5"
                fill="#7be4da"/>`

              :

              `<text x="58" y="65"
                fill="#7be4da"
                font-size="22">किताब</text>

              <text x="222" y="65"
                font-size="22"
                fill="#ffbf81">book</text>`

              }

            </g>

          </svg>

        </div>

      `;

      card.querySelector("h3").after(link);

      art=link.querySelector("g");

    }

    if(!art)return;

    let busy=false;

    function play(){

      if(busy||reduced.matches)return;

      busy=true;

      setTimeout(()=>busy=false,1800);

      function move(selector,frames){

        art.querySelectorAll(selector).forEach((el,i)=>{

          el.style.transformBox="fill-box";
          el.style.transformOrigin="center";

          el.animate(frames(i),{
            duration:1250,
            delay:i%8*48,
            easing:"ease-in-out"
          });

        });

      }

      if(href.includes("actionsic")){

        move("circle",i=>({
          transform:[
            "none",
            i<64
              ?"translate(145px,0) scale(.4)"
              :"scale(1.4)",
            "none"
          ]
        }));

      }

      if(href.includes("muffin-tools")){

        move("text",i=>({
          transform:[
            "none",
            "translateX("+((1-i)*64)+"px) scale(.6)",
            "none"
          ],
          opacity:[1,.25,1]
        }));

      }

      if(href.includes("indoml")){

        const bar=art.querySelectorAll("rect")[1];

        if(bar){
          bar.style.transformBox="fill-box";
          bar.style.transformOrigin="left";

          bar.animate({
            transform:["scaleX(.566)","scaleX(1)"]
          },1100);
        }

      }

      if(href.includes("ecosphere")){

        move("circle",()=>({
          opacity:[.2,1],
          transform:[
            "scale(.4)",
            "scale(1.35)",
            "scale(1)"
          ]
        }));

        move(".connection",()=>({
          strokeDasharray:["0 400","400 0"]
        }));

      }

      if(href.includes("road-safety")){

        for(let i=0;i<2;i++){

          const car=document.createElementNS(
            "http://www.w3.org/2000/svg","g"
          );

          car.innerHTML=`
            <rect x="-10" y="-6"
              width="20" height="12"
              rx="4" fill="#ffba79"/>

            <rect x="-5" y="-4"
              width="10" height="8"
              rx="2" fill="#312850"/>
          `;

          art.append(car);

          const trip=car.animate({

            transform:i?
              ["translate(340px,60px)","translate(22px,60px)"]:
              ["translate(22px,116px)","translate(340px,116px)"]

          },1400);

          trip.onfinish=()=>car.remove();

        }

      }

      if(href.includes("t2-baymax")){

        move("circle",()=>({
          transform:[
            "none",
            "translateY(-10px)",
            "none"
          ]
        }));

        move("path",i=>({
          transform:[
            "none",
            i===1?"translateY(7px)":"translateY(-7px)",
            "none"
          ]
        }));

      }

      if(href.includes("data-guardian")){

        move("path",()=>({
          filter:[
            "none",
            "drop-shadow(0 0 9px #7be4da)",
            "none"
          ]
        }));

      }

      if(href.includes("firststeps")){

        move("rect:not([stroke])",()=>({
          transform:[
            "scaleY(.6)",
            "scaleY(1.4)",
            "scaleY(.6)",
            "none"
          ]
        }));

      }

      if(href.includes("multilingual")){

        move("g",()=>({
          transform:[
            "none",
            "translateY(-15px)",
            "translate(143px,-15px)",
            "translateX(143px)",
            "none"
          ]
        }));

      }

      if(href.includes("codemix")){

        move("text",i=>({
          transform:[
            "none",
            i?"translate(-160px,20px)":
              "translate(160px,-20px)",
            "none"
          ]
        }));

      }

    }

    card.addEventListener("pointerenter",play);

    card.addEventListener("focusin",play);

  });

})();
