import { projects } from "./projects.js";
import { initToss } from "./toss.js";

// clock: my local time
const clock = document.getElementById("clock");
const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
const tick = () => { clock.textContent = `Jim Thorpe, PA, ${fmt.format(new Date()).toLowerCase().replace(" ", "")} here`; };
tick();
setInterval(tick, 15000);

// red pen marks. Drawn fresh on every load so they're never quite the same twice.
const wob = (n) => (Math.random() - 0.5) * n;

function circlePath(w, h) {
  const cx = w / 2, cy = h / 2, rx = w / 2 + 13, ry = h / 2 + 6;
  const start = -2.6 + wob(0.4), turns = Math.PI * 2 * 1.08;
  let d = "";
  for (let i = 0; i <= 40; i++) {
    const a = start + (turns * i) / 40;
    const grow = 1 + (i / 40) * 0.06;
    const x = cx + Math.cos(a) * rx * grow + wob(1.5);
    const y = cy + Math.sin(a) * ry * grow + wob(1.5);
    d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
  }
  return [d];
}

function underlinePath(w, h) {
  const y = h + 2;
  const a = `M${wob(4) - 2} ${y + wob(2)} Q ${w / 2} ${y + 4 + wob(3)} ${w + 4 + wob(4)} ${y - 1 + wob(2)}`;
  const b = `M${6 + wob(4)} ${y + 6 + wob(2)} Q ${w / 2} ${y + 8 + wob(3)} ${w - 6 + wob(4)} ${y + 4 + wob(2)}`;
  return [a, b];
}

document.querySelectorAll("[data-doodle]").forEach((el) => {
  const w = el.offsetWidth, h = el.offsetHeight;
  const kind = el.dataset.doodle;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "doodle");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", w);
  svg.setAttribute("height", h);
  svg.style.left = "0";
  svg.style.top = "0";
  const paths = kind === "circle" ? circlePath(w, h) : underlinePath(w, h);
  paths.forEach((d, i) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d);
    el.appendChild(svg);
    svg.appendChild(p);
    const len = Math.ceil(p.getTotalLength());
    p.style.setProperty("--len", len);
    p.style.animationDelay = `${0.5 + i * 0.35}s`;
  });
});

// the game
const findEl = document.getElementById("find");
const rarityEl = document.getElementById("find-rarity");
const textEl = document.getElementById("find-text");
const zoneEl = document.getElementById("find-zone");
const collectionEl = document.getElementById("collection");
const throwCountEl = document.getElementById("throw-count");

let throws = 0;
try { throws = Number(localStorage.getItem("dk-throws") || 0); } catch {}
throwCountEl.textContent = throws === 1 ? "1 time" : `${throws} times`;

function showCollection(list) {
  const n = list.filter((f) => f.found).length;
  collectionEl.innerHTML = `found ${n} of ${list.length}` + list.map((f) => `<i class="${f.found ? "on" : ""}" style="--c:${f.color}"></i>`).join("");
}

const toss = initToss({
  canvas: document.getElementById("toss"),
  onThrow() {
    throws++;
    try { localStorage.setItem("dk-throws", throws); } catch {}
    throwCountEl.textContent = throws === 1 ? "1 time" : `${throws} times`;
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

// projects table
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rows = document.getElementById("project-rows");
const sorted = [...projects].sort((a, b) => String(b.year).localeCompare(String(a.year)));
let html = "";
if (!projects.some((p) => p.status === "live" || p.status === "wip")) {
  html += `<tr class="soon"><td class="yr">2026</td><td class="nm">new stuff</td><td class="what">I'm building a few new things right now. They'll show up here when they're worth looking at.</td><td class="ln"></td></tr>`;
}
html += sorted.map((p) => {
  const links = [
    p.links?.live && `<a href="${esc(p.links.live)}" target="_blank" rel="noopener">try it</a>`,
    p.links?.repo && `<a href="${esc(p.links.repo)}" target="_blank" rel="noopener">code</a>`,
    p.links?.more && `<a href="${esc(p.links.more)}">read more</a>`,
  ].filter(Boolean).join("");
  const wip = p.status === "wip" ? " (in progress)" : "";
  return `<tr id="p-${esc(p.slug)}" class="${p.status === "wip" ? "soon" : ""}">
    <td class="yr">${esc(p.year)}</td>
    <td class="nm">${esc(p.title)}${wip}${p.note ? `<small>${esc(p.note)}</small>` : ""}</td>
    <td class="what">${esc(p.blurb)}<span>${(p.stack || []).map(esc).join(", ")}</span></td>
    <td class="ln">${links}</td>
  </tr>`;
}).join("");
rows.innerHTML = html;

// copy email
const copyBtn = document.getElementById("copy-email");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyBtn.textContent = "copied";
    setTimeout(() => (copyBtn.textContent = "copy"), 2000);
  } catch {
    // clipboard blocked (some embeds do this): select the address so Ctrl+C works
    const a = document.querySelector('#contact a[href^="mailto:"]');
    const r = document.createRange(); r.selectNodeContents(a);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    copyBtn.textContent = "selected, press Ctrl+C";
    setTimeout(() => (copyBtn.textContent = "copy"), 3000);
  }
});
