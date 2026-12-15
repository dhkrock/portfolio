// The desk at my grandparents' house in Jim Thorpe, drawn in SVG.
// Every object on it is one of my projects. Colours come from CSS so the
// room goes dark (and the lamp comes on) with the site's theme.

const hot = (id, label, href, body, tip) =>
  `<a class="hot" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} data-tip="${tip}" aria-label="${label}"><g>${body}</g></a>`;

// a few hand-placed stars for the night sky
const stars = [[40,30],[90,62],[150,24],[210,48],[262,20],[300,70],[120,96],[330,36],[60,110],[240,104]]
  .map(([x, y], i) => `<circle class="star" cx="${x}" cy="${y}" r="${i % 3 ? 1.4 : 2.1}" style="animation-delay:${(i * 0.37).toFixed(2)}s"/>`).join("");

// little houses in town, each with a window that lights up at night
const houses = [[38,226,30,22],[74,232,26,16],[108,222,34,26],[150,230,24,18],[250,228,28,20],[286,222,36,26]]
  .map(([x, y, w, h]) =>
    `<rect class="house" x="${x}" y="${y}" width="${w}" height="${h}"/>` +
    `<path class="roof" d="M${x - 3} ${y} L${x + w / 2} ${y - 12} L${x + w + 3} ${y} Z"/>` +
    `<rect class="lit" x="${x + w / 2 - 4}" y="${y + 6}" width="8" height="7"/>`).join("");

const windowView = `
  <g class="window" transform="translate(70 60)">
    <rect class="frame-out" x="-14" y="-14" width="388" height="344" rx="4"/>
    <clipPath id="pane"><rect x="0" y="0" width="360" height="316"/></clipPath>
    <g clip-path="url(#pane)">
      <rect class="sky" width="360" height="316"/>
      ${stars}
      <circle class="sun" cx="290" cy="64" r="24"/>
      <path class="moon" d="M300 44 a24 24 0 1 0 14 40 a19 19 0 1 1 -14 -40z"/>
      <path class="ridge3" d="M0 150 C 50 118, 90 128, 130 112 S 220 96, 260 118 S 330 110, 360 124 V316 H0Z"/>
      <path class="ridge2" d="M0 182 C 60 150, 110 172, 170 150 S 270 160, 360 146 V316 H0Z"/>
      <path class="ridge1" d="M0 214 C 70 196, 120 212, 190 200 S 300 214, 360 196 V316 H0Z"/>
      ${houses}
      <g class="steeple"><rect x="196" y="196" width="22" height="40"/><path d="M193 196 L207 160 L221 196Z"/><path class="cross" d="M207 150 v12 M202 155 h10"/><rect class="lit" x="203" y="206" width="8" height="10"/></g>
      <path class="river" d="M-10 270 C 80 252, 150 284, 230 262 S 330 258, 370 266 V 300 C 290 292, 220 300, 150 292 S 40 296, -10 300Z"/>
      <path class="ground" d="M0 296 C 90 290, 200 302, 360 292 V316 H0Z"/>
    </g>
    <path class="muntin" d="M180 0 V316 M0 158 H360"/>
    <rect class="frame" x="0" y="0" width="360" height="316"/>
    <rect class="sill" x="-24" y="316" width="408" height="16" rx="3"/>
  </g>`;

const orbit = hot("orbit", "Orbit, a gravity puzzle game", "#p-orbit", `
  <g transform="translate(498 70) rotate(2)">
    <rect class="poster" width="176" height="232"/>
    <text class="poster-t" x="16" y="28">PLATE VII</text>
    <ellipse class="orbit-path" cx="88" cy="124" rx="66" ry="42" transform="rotate(-18 88 124)"/>
    <circle class="planet" cx="88" cy="124" r="22"/>
    <circle class="planet2" cx="146" cy="92" r="8"/>
    <circle class="planet2" cx="40" cy="170" r="5"/>
    <path class="probe-trail" d="M28 192 C 46 178, 66 162, 66 146"/>
    <circle class="probe" cx="66" cy="146" r="3.5"/>
    <text class="poster-s" x="16" y="214">ORBIT · a star atlas</text>
    <rect class="tape" x="-10" y="-8" width="36" height="14" transform="rotate(-24 8 0)"/>
    <rect class="tape" x="152" y="-8" width="36" height="14" transform="rotate(22 170 0)"/>
  </g>`, "Orbit");

const sketch = hot("sketchroom", "Sketchroom, a shared whiteboard", "#p-sketchroom", `
  <g transform="translate(722 62)">
    <rect class="board-frame" x="-10" y="-10" width="406" height="246" rx="6"/>
    <rect class="board" width="386" height="226" rx="2"/>
    <rect class="chalk" x="40" y="36" width="78" height="42" rx="3"/>
    <rect class="chalk" x="232" y="30" width="86" height="46" rx="3"/>
    <rect class="chalk" x="136" y="138" width="80" height="44" rx="3"/>
    <path class="chalk" d="M118 58 C 160 52, 196 52, 232 54 M86 80 C 100 120, 120 140, 136 156 M276 78 C 260 120, 236 140, 216 156"/>
    <path class="chalk wig" d="M52 56 q8 -8 16 0 t16 0 t16 0 M246 52 q8 -8 16 0 t16 0 t16 0 M148 160 q8 -8 16 0 t16 0 t16 0"/>
    <ellipse class="redpen" cx="176" cy="160" rx="62" ry="36" transform="rotate(-6 176 160)"/>
    <path class="cur1" d="M300 150 l0 22 l6 -6 l8 12 l4 -2 l-8 -12 l9 0z"/>
    <path class="cur2" d="M60 150 l0 22 l6 -6 l8 12 l4 -2 l-8 -12 l9 0z"/>
    <path class="tray" d="M120 228 h150"/>
  </g>`, "Sketchroom");

const slate = hot("slate", "slate, a TV guide for sports", "#p-slate", `
  <g transform="translate(432 314)">
    <rect class="mon" x="0" y="0" width="300" height="190" rx="10"/>
    <rect class="screen" x="14" y="14" width="272" height="150" rx="3"/>
    <text class="slate-t" x="28" y="48">slate<tspan class="dot">.</tspan></text>
    <path class="rule2" d="M28 58 H272"/>
    <g class="list">
      <path d="M28 76 H70 M80 76 H190 M250 76 H272"/>
      <path d="M28 94 H62 M80 94 H176 M250 94 H272"/>
      <path d="M28 112 H70 M80 112 H200 M244 112 H272"/>
      <path d="M28 130 H58 M80 130 H168 M250 130 H272"/>
      <path d="M28 148 H66 M80 148 H186 M248 148 H272"/>
    </g>
    <path class="leader" d="M194 76 H244 M180 94 H244 M204 112 H240 M172 130 H244 M190 148 H242"/>
    <path class="live" d="M28 112 H70"/>
    <rect class="mon" x="124" y="190" width="52" height="24"/>
    <rect class="mon" x="92" y="210" width="116" height="12" rx="4"/>
  </g>`, "slate");

const luau = hot("luau-playground", "Luau Playground, an interpreter", "#p-luau-playground", `
  <g transform="translate(172 396)">
    <path class="lap" d="M6 0 H210 L222 122 H-6 Z"/>
    <rect class="lap-screen" x="18" y="12" width="182" height="98" rx="2"/>
    <g class="code">
      <path class="c1" d="M30 30 H70 M76 30 H120"/>
      <path class="c2" d="M42 44 H96 M102 44 H150"/>
      <path class="c3" d="M42 58 H84 M90 58 H176"/>
      <path class="c1" d="M54 72 H110"/>
      <path class="c2" d="M42 86 H70"/>
      <path class="c1" d="M30 100 H58"/>
    </g>
    <path class="lap" d="M-30 122 H252 L240 140 H-18 Z"/>
  </g>`, "Luau Playground");

const magnet = hot("magnet-toss", "Magnet Toss, a Roblox game", "#p-magnet-toss", `
  <g transform="translate(772 466)">
    <g transform="rotate(-28 40 30)">
      <path class="mag" d="M0 0 h26 v34 a14 14 0 0 0 28 0 v-34 h26 v34 a40 40 0 0 1 -80 0z"/>
      <rect class="tip" x="0" y="0" width="26" height="14"/>
      <rect class="tip" x="54" y="0" width="26" height="14"/>
    </g>
    <path class="spark" d="M98 0 l6 -12 M108 10 l12 -4 M94 -10 l-2 -12"/>
  </g>`, "Magnet Toss");

const mug = hot("fidelity", "Four years at Fidelity", "#fidelity", `
  <g transform="translate(916 466)">
    <path class="steam" d="M18 -8 c-8 -12 8 -18 0 -30 M38 -8 c-8 -12 8 -18 0 -30"/>
    <path class="mug" d="M0 0 h58 v62 a8 8 0 0 1 -8 8 h-42 a8 8 0 0 1 -8 -8z"/>
    <path class="mug-h" d="M58 14 c22 0 22 34 0 34"/>
    <text class="mug-f" x="29" y="34" text-anchor="middle">Fidelity</text>
    <path class="mug-band" d="M8 42 H50"/>
    <text class="mug-t" x="29" y="58" text-anchor="middle">2022–26</text>
  </g>`, "Fidelity");

// a fat green ledger book, lying on the desk
const ledger = hot("ledgerd", "ledgerd, a Java ledger service", "#p-ledgerd", `
  <g transform="translate(18 486)">
    <rect class="pages" x="6" y="14" width="104" height="30" rx="2"/>
    <path class="page-lines" d="M10 22 H106 M10 28 H106 M10 34 H106 M10 40 H106"/>
    <path class="ledger" d="M0 10 h112 a4 4 0 0 1 4 4 v2 h-116 z"/>
    <path class="ledger" d="M0 44 h116 v6 h-116 z"/>
    <rect class="ledger" x="-4" y="8" width="14" height="44" rx="3"/>
    <rect class="ledger-label" x="36" y="-2" width="44" height="14" rx="1" transform="rotate(-3 58 5)"/>
    <text class="ledger-t" x="58" y="9" text-anchor="middle" transform="rotate(-3 58 5)">LEDGER</text>
  </g>`, "ledgerd");

// a tractor-feed printout taped to the open wall by the lamp, curling a little at the bottom
const printout = hot("tally", "tally, a reconciliation tool", "#p-tally", `
  <g transform="translate(846 314) rotate(3) scale(0.9)">
    <path class="paper" d="M0 0 H112 V96 C 112 112, 100 122, 84 118 C 70 114, 40 120, 0 116 Z"/>
    <g class="holes">${[8, 24, 40, 56, 72, 88, 104].map((y) => `<circle cx="7" cy="${y}" r="2.4"/><circle cx="105" cy="${y}" r="2.4"/>`).join("")}</g>
    <path class="print" d="M18 14 H64 M18 26 H86 M18 38 H78 M18 50 H86 M18 62 H58"/>
    <path class="print-dots" d="M68 26 H84 M66 38 H76 M66 50 H84"/>
    <g transform="rotate(-10 56 88)"><rect class="stamp" x="12" y="78" width="90" height="20"/><text class="stamp-t" x="57" y="92" text-anchor="middle">OUT OF BALANCE</text></g>
    <rect class="tape" x="36" y="-8" width="40" height="14" transform="rotate(-4 56 0)"/>
  </g>`, "tally");

// a blue cookie tin that has, of course, sewing supplies in it
const tin = `
  <g class="tin-g" transform="translate(1012 478)">
    <ellipse class="tin" cx="60" cy="44" rx="60" ry="14"/>
    <path class="tin" d="M0 12 v32 a60 14 0 0 0 120 0 v-32"/>
    <ellipse class="tin-top" cx="60" cy="12" rx="60" ry="14"/>
    <ellipse class="tin-ring" cx="60" cy="12" rx="44" ry="9"/>
    <path class="thread" d="M84 -4 c10 -10 20 -6 16 4"/>
  </g>`;

const lamp = `
  <g class="lamp-g">
    <path class="beam" d="M1072 372 L930 536 H1150 Z"/>
    <path class="lamp" d="M1150 534 h44 M1172 534 L1160 420 L1100 352"/>
    <circle class="lamp-j" cx="1160" cy="420" r="6"/>
    <path class="lamp-shade" d="M1058 330 l50 -12 l18 40 l-60 22z"/>
  </g>`;

const desk = `
  <rect class="desk" x="-4" y="536" width="1208" height="22"/>
  <rect class="desk-front" x="-4" y="558" width="1208" height="74"/>
  <rect class="drawer" x="470" y="572" width="260" height="40" rx="3"/>
  <path class="knob" d="M590 592 h20"/>`;

export function sceneSVG() {
  return `
  <svg class="scene" viewBox="0 0 1200 628" role="group" aria-label="My desk in Jim Thorpe. Each object links to a project.">
    <defs>
      <filter id="wobble"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
      <pattern id="paper-stripes" width="26" height="26" patternUnits="userSpaceOnUse"><path class="wallp" d="M13 0 V26"/></pattern>
    </defs>
    <rect class="wall" width="1200" height="540"/>
    <rect width="1200" height="540" fill="url(#paper-stripes)"/>
    <g filter="url(#wobble)">
      ${windowView}
      ${orbit}
      ${sketch}
      ${printout}
      ${desk}
      ${lamp}
      ${slate}
      ${luau}
      ${ledger}
      ${magnet}
      ${mug}
      ${tin}
    </g>
  </svg>
  <p class="scene-tip" aria-hidden="true"></p>`;
}

// hover labels that follow the pointer, in red pen
export function wireScene(root) {
  const tip = root.querySelector(".scene-tip");
  root.querySelectorAll(".hot").forEach((a) => {
    const show = (x, y) => {
      tip.textContent = a.dataset.tip + " →";
      tip.style.transform = `translate(${x + 14}px, ${y - 30}px)`;
      tip.classList.add("on");
    };
    a.addEventListener("pointermove", (e) => {
      const r = root.getBoundingClientRect();
      show(e.clientX - r.left, e.clientY - r.top);
    });
    a.addEventListener("pointerleave", () => tip.classList.remove("on"));
    a.addEventListener("focus", () => {
      const r = root.getBoundingClientRect(), b = a.getBoundingClientRect();
      show(b.left - r.left + b.width / 2, b.top - r.top);
    });
    a.addEventListener("blur", () => tip.classList.remove("on"));
  });
}
