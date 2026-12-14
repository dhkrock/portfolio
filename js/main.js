import { projects } from "./projects.js";
import { initToss } from "./toss.js";

// ---------- live clock (Daniel's local time) ----------
const clock = document.getElementById("clock");
const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: "America/New_York" });
const tick = () => { clock.textContent = `Jim Thorpe, PA · ${fmt.format(new Date())} ET`; };
tick(); setInterval(tick, 1000);
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- toss toy ----------
const findEl = document.getElementById("find");
const rarityEl = document.getElementById("find-rarity");
const textEl = document.getElementById("find-text");
const zoneEl = document.getElementById("find-zone");
const distEl = document.getElementById("toy-dist");
const hintEl = document.getElementById("toy-hint");
const collectionEl = document.getElementById("collection");
const throwCountEl = document.getElementById("throw-count");
let throws = 0;
try { throws = Number(sessionStorage.getItem("dk-throws") || 0); } catch {}
throwCountEl.textContent = throws;

function renderCollection(list) {
  const n = list.filter((f) => f.found).length;
  collectionEl.innerHTML = `collection ${n}/${list.length} ` + list.map((f) => `<i class="${f.found ? "on" : ""}" style="--c:${f.color}"></i>`).join("");
}

const toss = initToss({
  canvas: document.getElementById("toss"),
  onThrow() {
    throws++; try { sessionStorage.setItem("dk-throws", throws); } catch {} throwCountEl.textContent = throws;
    hintEl.innerHTML = "nice. hold again to throw farther";
  },
  onFind(find) {
    if (!find) { findEl.hidden = true; return; }
    rarityEl.textContent = (find.isNew ? "New · " : "") + find.rarity.name;
    rarityEl.style.background = find.rarity.color;
    textEl.textContent = find.text;
    zoneEl.textContent = `${find.zone} · ${find.meters.toLocaleString()} m${find.perfect ? " · perfect throw!" : ""}`;
    distEl.textContent = `${find.meters.toLocaleString()} m`;
    findEl.hidden = false;
    renderCollection(find.found);
  },
});
renderCollection(toss.summary());

// ---------- carousel ----------
const slides = [...document.querySelectorAll("#carousel img")];
const dots = document.getElementById("carousel-dots");
let cur = 0, timer;
slides.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("role", "tab"); b.setAttribute("aria-label", `Screenshot ${i + 1}`);
  b.addEventListener("click", () => { show(i); restart(); });
  dots.appendChild(b);
});
function show(i) {
  cur = i;
  slides.forEach((s, k) => s.classList.toggle("on", k === i));
  [...dots.children].forEach((d, k) => d.setAttribute("aria-selected", String(k === i)));
}
function restart() { clearInterval(timer); timer = setInterval(() => show((cur + 1) % slides.length), 4200); }
show(0); restart();

// ---------- projects ----------
const grid = document.getElementById("project-grid");
const STATUS = { live: "Shipped", wip: "In the workshop", archive: "Hackathon" };
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

grid.innerHTML = projects.map((p) => {
  const media = p.media
    ? `<img src="${esc(p.media)}" alt="" loading="lazy" />`
    : `<div class="card__ph ${p.status === "wip" ? "card__ph--stripes" : ""}" style="${p.status === "wip" ? "" : `background:${esc(p.accent || "#ebe5d9")}`}">${p.status === "wip" ? "soon" : esc(p.title.charAt(0))}</div>`;
  const links = [
    p.links?.live && `<a href="${esc(p.links.live)}" target="_blank" rel="noopener">live ↗</a>`,
    p.links?.repo && `<a href="${esc(p.links.repo)}" target="_blank" rel="noopener">code ↗</a>`,
  ].filter(Boolean).join("");
  return `
  <article class="card reveal" data-status="${esc(p.status)}">
    <div class="card__media">${media}</div>
    <div class="card__body">
      <div class="card__top"><h3>${esc(p.title)}</h3><span class="mono muted">${esc(p.year)}</span></div>
      ${p.metric ? `<span class="card__metric">${esc(p.metric)}</span>` : ""}
      <p>${esc(p.blurb)}</p>
      <div class="tags">${(p.stack || []).map((s) => `<span>${esc(s)}</span>`).join("")}</div>
      <div class="card__foot"><span class="badge badge--${esc(p.status)}">${STATUS[p.status] || ""}</span><div class="card__links">${links}</div></div>
    </div>
  </article>`;
}).join("");

document.getElementById("filters").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach((x) => x.classList.toggle("is-on", x === b));
  const f = b.dataset.filter;
  grid.querySelectorAll(".card").forEach((c) => { c.hidden = f !== "all" && c.dataset.status !== f; });
});
// hide filters with no projects
document.querySelectorAll("#filters button[data-filter]").forEach((b) => {
  const f = b.dataset.filter;
  if (f !== "all" && !projects.some((p) => p.status === f)) b.hidden = true;
});

// ---------- email copy ----------
const copyBtn = document.getElementById("copy-email");
copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(copyBtn.dataset.email); document.getElementById("copy-hint").textContent = "copied! talk soon"; }
  catch { location.href = `mailto:${copyBtn.dataset.email}`; }
});

// ---------- scroll reveal ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
