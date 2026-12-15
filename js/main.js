import { projects, hackathons } from "./projects.js";
import { initToss } from "./toss.js";
import { sceneSVG, wireScene } from "./scene.js";

const sceneEl = document.getElementById("scene");
sceneEl.innerHTML = sceneSVG();
wireScene(sceneEl);

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// theme: follows the system until you pick one, then remembers it
const root = document.documentElement;
const themeBtn = document.getElementById("theme");
const sysDark = matchMedia("(prefers-color-scheme: dark)");
function setTheme(t, save) {
  root.dataset.theme = t;
  themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  if (save) { try { localStorage.setItem("dk-theme", t); } catch {} }
}
setTheme(root.dataset.theme || (sysDark.matches ? "dark" : "light"), false);
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
sysDark.addEventListener("change", (e) => {
  let saved = null;
  try { saved = localStorage.getItem("dk-theme"); } catch {}
  if (!saved) setTheme(e.matches ? "dark" : "light", false);
});

// clock: my local time
const clock = document.getElementById("clock");
const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
const tick = () => { clock.textContent = `Jim Thorpe, PA · ${fmt.format(new Date()).toLowerCase().replace(" ", "")}`; };
tick();
setInterval(tick, 15000);
document.getElementById("year").textContent = new Date().getFullYear();

// intro: every project gets a little chip with a peek at its screenshot
const chips = projects.map((p) =>
  `<a class="pchip" href="#p-${esc(p.slug)}"><img src="${esc(p.media)}" alt="" />${esc(p.title)}<span class="peek"><img src="${esc(p.media)}" alt="" loading="lazy" /></span></a>`);
document.getElementById("intro-projects").innerHTML =
  chips.slice(0, -1).join(", ") + (chips.length > 1 ? " and " : "") + chips[chips.length - 1] + ".";

// projects
document.getElementById("project-list").innerHTML = projects.map((p) => {
  const media = `<img src="${esc(p.media)}" alt="Screenshot of ${esc(p.title)}" width="1400" height="875" loading="lazy" />`;
  const href = p.links?.live || p.links?.repo;
  return `
  <article class="proj" id="p-${esc(p.slug)}">
    ${href ? `<a class="proj__media" href="${esc(href)}" target="_blank" rel="noopener" style="--panel:${esc(p.panel)}" aria-label="Open ${esc(p.title)}">${media}</a>`
           : `<div class="proj__media" style="--panel:${esc(p.panel)}">${media}</div>`}
    <div>
      <p class="proj__kind">${esc(p.kind)}, ${esc(p.year)}</p>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.blurb)}</p>
      ${p.points?.length ? `<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <ul class="stack">${(p.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <div class="btns">
        ${p.links?.live ? `<a class="btn btn--solid" href="${esc(p.links.live)}" target="_blank" rel="noopener">${esc(p.links.liveLabel || "Try it")} ↗</a>` : ""}
        ${p.links?.repo ? `<a class="btn" href="${esc(p.links.repo)}" target="_blank" rel="noopener">Code ↗</a>` : ""}
      </div>
    </div>
  </article>`;
}).join("");

document.getElementById("hack-list").innerHTML = hackathons.map((h) => `
  <li>
    <span class="yr">${esc(h.year)}</span>
    <span class="nm"><b>${esc(h.title)}</b>${h.note ? `<small>${esc(h.note)}</small>` : ""}</span>
    <span class="what">${esc(h.blurb)}<small>${(h.stack || []).map(esc).join(", ")}</small></span>
  </li>`).join("");

// red pen marks, drawn fresh on every load so they're never quite the same twice
const wob = (n) => (Math.random() - 0.5) * n;
function circlePath(w, h) {
  const cx = w / 2, cy = h / 2, rx = w / 2 + 13, ry = h / 2 + 6;
  const start = -2.6 + wob(0.4), turns = Math.PI * 2 * 1.08;
  let d = "";
  for (let i = 0; i <= 40; i++) {
    const a = start + (turns * i) / 40, grow = 1 + (i / 40) * 0.06;
    d += (i ? " L" : "M") + (cx + Math.cos(a) * rx * grow + wob(1.5)).toFixed(1) + " " + (cy + Math.sin(a) * ry * grow + wob(1.5)).toFixed(1);
  }
  return [d];
}
function underlinePath(w, h) {
  const y = h + 2;
  return [
    `M${wob(4) - 2} ${y + wob(2)} Q ${w / 2} ${y + 4 + wob(3)} ${w + 4 + wob(4)} ${y - 1 + wob(2)}`,
    `M${6 + wob(4)} ${y + 6 + wob(2)} Q ${w / 2} ${y + 8 + wob(3)} ${w - 6 + wob(4)} ${y + 4 + wob(2)}`,
  ];
}
document.fonts.ready.then(() => document.querySelectorAll("[data-doodle]").forEach((el) => {
  const w = el.offsetWidth, h = el.offsetHeight;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "doodle");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", w);
  svg.setAttribute("height", h);
  svg.style.left = "0";
  svg.style.top = "0";
  el.appendChild(svg);
  (el.dataset.doodle === "circle" ? circlePath(w, h) : underlinePath(w, h)).forEach((d, i) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
    p.style.setProperty("--len", Math.ceil(p.getTotalLength()));
    p.style.animationDelay = `${0.5 + i * 0.35}s`;
  });
}));

// the game
const findEl = document.getElementById("find");
const rarityEl = document.getElementById("find-rarity");
const textEl = document.getElementById("find-text");
const zoneEl = document.getElementById("find-zone");
const collectionEl = document.getElementById("collection");
const throwCountEl = document.getElementById("throw-count");
let throws = 0;
try { throws = Math.floor(Number(localStorage.getItem("dk-throws"))); } catch {}
if (!Number.isFinite(throws) || throws < 0 || throws > 1e9) throws = 0;
const showThrows = () => { throwCountEl.textContent = throws === 1 ? "1 time" : `${throws} times`; };
showThrows();

function showCollection(list) {
  const n = list.filter((f) => f.found).length;
  collectionEl.innerHTML = `found ${n} of ${list.length}` + list.map((f) => `<i class="${f.found ? "on" : ""}" style="--c:${f.color}"></i>`).join("");
}
const toss = initToss({
  canvas: document.getElementById("toss"),
  isDark: () => root.dataset.theme === "dark",
  onThrow() {
    throws++;
    try { localStorage.setItem("dk-throws", throws); } catch {}
    showThrows();
  },
  onFind(find) {
    if (!find) { findEl.hidden = true; return; }
    rarityEl.textContent = find.rarity.name + (find.isNew ? " (new)" : "");
    rarityEl.style.background = find.rarity.color;
    textEl.textContent = find.text;
    zoneEl.textContent = `${find.zone}, ${find.meters.toLocaleString()} m${find.perfect ? ", perfect throw" : ""}`;
    findEl.hidden = false;
    showCollection(find.found);
  },
});
showCollection(toss.summary());

// copy email
const copyBtn = document.getElementById("copy-email");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyBtn.textContent = "copied";
    setTimeout(() => (copyBtn.textContent = "copy"), 2000);
  } catch {
    const a = document.querySelector('#contact a[href^="mailto:"]');
    const r = document.createRange(); r.selectNodeContents(a);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    copyBtn.textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "selected, press ⌘C" : matchMedia("(pointer: coarse)").matches ? "selected, now copy it" : "selected, press Ctrl+C";
    setTimeout(() => (copyBtn.textContent = "copy"), 3000);
  }
});

// back to top: smooth unless the reader prefers less motion; the #top anchor still works without JS
document.getElementById("to-top").addEventListener("click", (e) => {
  e.preventDefault();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  history.replaceState(null, "", location.pathname + location.search);
});
