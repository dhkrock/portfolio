// A tiny take on Magnet Toss: hold to charge the meter, release to throw.
// The magnet lands in a zone and pulls back a fact; farther zones roll rarer facts.

const RARITIES = [
  { name: "Common", color: "#8c877c" },
  { name: "Uncommon", color: "#3fb56b" },
  { name: "Rare", color: "#2f6fde" },
  { name: "Epic", color: "#9b51e0" },
  { name: "Legendary", color: "#f2a20c" },
  { name: "Mythic", color: "#e5372b" },
];

const FACTS = [
  { r: 0, text: "Lives in Jim Thorpe, PA, a mountain town that calls itself the Switzerland of America." },
  { r: 0, text: "Boston University, B.S. Computer Science, class of 2022." },
  { r: 0, text: "Started in IT support at BU, then trained the next round of new hires." },
  { r: 1, text: "Wrote the Jenkins pipelines and ran the weekly releases to Kubernetes on EKS, always outside market hours." },
  { r: 1, text: "Writes Angular by day and Luau by night, and doesn't mix up the semicolons. Mostly." },
  { r: 2, text: "Built a Drools rules engine that enforces MSRB regulatory rules, plus the UI to review its calls." },
  { r: 2, text: "Won the Appsmith Challenge with Task2Go, a pandemic-era gig marketplace." },
  { r: 3, text: "Moved a municipal-securities platform off COBOL mainframes and onto AWS." },
  { r: 3, text: "Made Wolfram's Top 25 with a restaurant matchmaker for two picky eaters." },
  { r: 4, text: "With his team, made the new trade platform 45% faster than the mainframe benchmark with parallel pods, threads and caching." },
  { r: 4, text: "Wrote a pacing simulator so a free Magnet Toss player reaches Space in about a week." },
  { r: 5, text: "Built a whole Roblox game solo: 60 treasures, 2 worlds, 16k lines of tested Luau." },
];

const ZONES = [
  { name: "Junkyard", ground: "#8f887a", top: "#b5ae9f", weights: [70, 25, 5, 0, 0, 0] },
  { name: "Beach", ground: "#efcb6b", top: "#fbe6a6", weights: [40, 35, 20, 5, 0, 0] },
  { name: "Desert", ground: "#e39443", top: "#f6bd77", weights: [15, 30, 35, 15, 5, 0] },
  { name: "Shipwreck", ground: "#2f8fd8", top: "#7fd0ff", weights: [5, 15, 30, 30, 15, 5] },
  { name: "Volcano", ground: "#3a2a2e", top: "#5b4348", weights: [0, 5, 15, 30, 30, 20] },
];

const STORE_KEY = "dk-toss-found";

export function initToss({ canvas, onFind, onThrow, isDark = () => false }) {
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, dpr = 1;
  let state = "idle"; // idle | charging | flying | landed
  let chargeStart = 0, power = 0, flight = null, landed = null, t0 = performance.now();
  let particles = [];
  let found = new Set();
  try {
    // keep only real fact numbers, whatever ended up in storage
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    if (Array.isArray(saved)) found = new Set(saved.filter((i) => Number.isInteger(i) && i >= 0 && i < FACTS.length));
  } catch {}
  const stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random() * 0.6, s: Math.random() < 0.2 ? 2 : 1, p: Math.random() * 6 }));
  const clouds = Array.from({ length: 4 }, (_, i) => ({ x: Math.random(), y: 0.12 + Math.random() * 0.22, s: 0.7 + Math.random() * 0.6, v: 0.004 + i * 0.002 }));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  const groundY = () => H - Math.max(46, H * 0.17);
  const fieldStart = () => W * 0.17;
  const zoneW = () => (W - fieldStart()) / ZONES.length;
  const playerX = () => W * 0.08;

  // ---------- input ----------
  function start(e) {
    if (e) e.preventDefault();
    if (state === "flying") return;
    state = "charging"; chargeStart = performance.now(); landed = null;
    onFind?.(null);
  }
  function release() {
    if (state !== "charging") return;
    const p = power;
    const perfect = p > 0.94;
    const reach = 0.06 + p * 0.94 * (perfect ? 1 : 0.9 + Math.random() * 0.08);
    const tx = fieldStart() + reach * (W - fieldStart() - 14);
    flight = { sx: playerX() + 14, sy: groundY() - 40, tx, ty: groundY() - 2, start: performance.now(), dur: reduce ? 1 : 900 + reach * 600, apex: 0.35 + reach * 0.45, perfect };
    state = "flying";
    onThrow?.();
  }
  canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture?.(e.pointerId); start(e); });
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("keydown", (e) => {
    if (e.code !== "Space" && e.key !== "e" && e.key !== "E") return;
    e.preventDefault(); // held space auto-repeats; never let it scroll the page
    if (!e.repeat) start(e);
  });
  // if focus leaves mid-charge (alt-tab, tab key, phone call), throw with what was charged
  canvas.addEventListener("blur", release);
  window.addEventListener("blur", release);
  document.addEventListener("visibilitychange", () => { if (document.hidden) release(); });
  canvas.addEventListener("keyup", (e) => {
    if (e.code === "Space" || e.key === "e" || e.key === "E") { e.preventDefault(); release(); }
  });

  function land() {
    const zi = Math.max(0, Math.min(ZONES.length - 1, Math.floor((flight.tx - fieldStart()) / zoneW())));
    const zone = ZONES[zi];
    const weights = flight.perfect ? zone.weights.map((w, i) => w * (1 + i * 0.6)) : zone.weights;
    let r = pick(weights);
    // prefer facts not yet found at that rarity, fall back to any
    let pool = FACTS.map((f, i) => ({ ...f, i })).filter((f) => f.r === r);
    while (!pool.length && r > 0) { r--; pool = FACTS.map((f, i) => ({ ...f, i })).filter((f) => f.r === r); }
    const fresh = pool.filter((f) => !found.has(f.i));
    const fact = (fresh.length ? fresh : pool)[Math.floor(Math.random() * (fresh.length ? fresh.length : pool.length))];
    const isNew = !found.has(fact.i);
    found.add(fact.i);
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...found])); } catch {}
    const meters = Math.round(((flight.tx - fieldStart()) / (W - fieldStart())) * 3000);
    landed = { x: flight.tx, y: flight.ty, rarity: RARITIES[fact.r], at: performance.now() };
    burst(flight.tx, flight.ty, RARITIES[fact.r].color, 18 + fact.r * 8);
    state = "landed";
    onFind?.({ text: fact.text, rarity: RARITIES[fact.r], zone: zone.name, meters, isNew, perfect: flight.perfect, found: foundSummary() });
    flight = null;
  }

  function foundSummary() {
    return FACTS.map((f, i) => ({ found: found.has(i), color: RARITIES[f.r].color }));
  }

  function pick(weights) {
    const total = weights.reduce((a, b) => a + b, 0);
    let x = Math.random() * total;
    for (let i = 0; i < weights.length; i++) { if ((x -= weights[i]) < 0) return i; }
    return 0;
  }

  function burst(x, y, color, n) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * Math.random(), s = 1.5 + Math.random() * 4;
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, color: Math.random() < 0.3 ? "#fff" : color });
    }
  }

  // ---------- drawing ----------
  function drawSky(t) {
    const night = isDark();
    const g = ctx.createLinearGradient(0, 0, 0, H);
    if (night) { g.addColorStop(0, "#0b1530"); g.addColorStop(1, "#24375e"); }
    else { g.addColorStop(0, "#7cc3ff"); g.addColorStop(1, "#d9f0ff"); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (night) {
      for (const st of stars) {
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t / 600 + st.p);
        ctx.fillStyle = "#fff"; ctx.fillRect(st.x * W, st.y * H, st.s, st.s);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#f4efd9"; ctx.beginPath(); ctx.arc(W * 0.88, H * 0.16, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0e1a38"; ctx.beginPath(); ctx.arc(W * 0.88 + 7, H * 0.16 - 4, 14, 0, Math.PI * 2); ctx.fill();
      for (const c of clouds) { if (!reduce) c.x = (c.x + c.v / 60) % 1.2; }
      return;
    }
    // sun rays
    ctx.save(); ctx.globalAlpha = 0.08; ctx.translate(W * 0.88, H * 0.1);
    ctx.rotate(t * 0.00005);
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, -40); ctx.lineTo(W, 40); ctx.fill(); }
    ctx.restore();
    for (const c of clouds) {
      if (!reduce) c.x = (c.x + c.v / 60) % 1.2;
      cloud((c.x - 0.1) * W, c.y * H, c.s * Math.max(0.7, W / 900));
    }
  }
  function cloud(x, y, s) {
    ctx.fillStyle = "rgba(255,255,255,.95)";
    ctx.beginPath();
    roundRect(x - 40 * s, y, 90 * s, 24 * s, 12 * s);
    ctx.arc(x - 8 * s, y + 2 * s, 18 * s, 0, Math.PI * 2);
    ctx.arc(x + 18 * s, y + 4 * s, 13 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  function roundRect(x, y, w, h, r) {
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawField(t) {
    const gy = groundY();
    // hub
    ctx.fillStyle = "#c9c2b3"; ctx.fillRect(0, gy, fieldStart(), H - gy);
    ctx.fillStyle = "#e4ded0"; ctx.fillRect(0, gy, fieldStart(), 8);
    // throw line
    ctx.fillStyle = "#f5c84b"; ctx.fillRect(fieldStart() - 4, gy - 2, 4, H - gy + 2);
    ZONES.forEach((z, i) => {
      const x = fieldStart() + i * zoneW();
      ctx.fillStyle = z.ground; ctx.fillRect(x, gy, zoneW() + 1, H - gy);
      ctx.fillStyle = z.top; ctx.fillRect(x, gy, zoneW() + 1, 8);
      ctx.strokeStyle = "rgba(0,0,0,.08)"; ctx.lineWidth = 1;
      for (let gx = x; gx < x + zoneW(); gx += 18) { ctx.beginPath(); ctx.moveTo(gx, gy + 8); ctx.lineTo(gx, H); ctx.stroke(); }
      ctx.strokeStyle = "rgba(22,20,15,.6)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, H); ctx.stroke();
      prop(i, x + zoneW() / 2, gy, t);
      ctx.fillStyle = i === 4 ? "rgba(255,255,255,.75)" : "rgba(22,20,15,.55)";
      ctx.font = `500 ${Math.min(11, Math.floor(zoneW() / 8.5))}px Helvetica, Arial, sans-serif`; ctx.textAlign = "center";
      ctx.fillText(z.name.toUpperCase(), x + zoneW() / 2, gy + 26);
    });
    ctx.strokeStyle = "#16140f"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
  }

  function prop(i, x, gy, t) {
    const s = Math.max(0.6, Math.min(1.1, W / 900));
    ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
    ctx.lineWidth = 2; ctx.strokeStyle = "#16140f";
    if (i === 0) { // junk pile + tire
      ctx.fillStyle = "#6f6a5f"; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-10, -26); ctx.lineTo(8, -14); ctx.lineTo(30, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2e2b26"; ctx.beginPath(); ctx.arc(14, -10, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#6f6a5f"; ctx.beginPath(); ctx.arc(14, -10, 4, 0, Math.PI * 2); ctx.fill();
    } else if (i === 1) { // palm
      const sway = reduce ? 0 : Math.sin(t / 700) * 0.06;
      ctx.rotate(sway);
      ctx.strokeStyle = "#7a4a22"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-6, -30, 4, -62); ctx.stroke();
      ctx.strokeStyle = "#2f9a4e"; ctx.lineWidth = 4;
      for (const a of [-2.6, -2, -1.1, -0.5, 0.2]) { ctx.beginPath(); ctx.moveTo(4, -62); ctx.quadraticCurveTo(4 + Math.cos(a) * 20, -62 + Math.sin(a) * 20 - 6, 4 + Math.cos(a) * 34, -62 + Math.sin(a) * 26 + 12); ctx.stroke(); }
    } else if (i === 2) { // cactus
      ctx.fillStyle = "#3fb56b";
      ctx.beginPath(); roundRect(-7, -54, 14, 54, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); roundRect(-22, -40, 10, 22, 5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); roundRect(12, -46, 10, 20, 5); ctx.fill(); ctx.stroke();
    } else if (i === 3) { // waves + mast
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2.5;
      for (let k = 0; k < 2; k++) { ctx.beginPath(); for (let wx = -40; wx <= 40; wx += 4) { const wy = 40 + k * 12 + Math.sin(wx / 7 + t / 400 + k) * 3; wx === -40 ? ctx.moveTo(wx, wy) : ctx.lineTo(wx, wy); } ctx.stroke(); }
      ctx.strokeStyle = "#16140f"; ctx.lineWidth = 2;
      ctx.fillStyle = "#7a4a22"; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(22, 0); ctx.lineTo(14, -10); ctx.lineTo(-20, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(4, -52); ctx.stroke();
      ctx.fillStyle = "#f6efe0"; ctx.beginPath(); ctx.moveTo(5, -50); ctx.quadraticCurveTo(22, -36, 7, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else { // volcano
      ctx.fillStyle = "#4c3a3e"; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-12, -64); ctx.lineTo(12, -64); ctx.lineTo(50, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ff6a2b"; ctx.beginPath(); ctx.moveTo(-12, -64); ctx.lineTo(12, -64); ctx.lineTo(6, -50); ctx.lineTo(0, -58); ctx.lineTo(-6, -48); ctx.closePath(); ctx.fill();
      if (!reduce) { ctx.fillStyle = "rgba(255,255,255,.5)"; for (let k = 0; k < 3; k++) { const p = ((t / 1600) + k / 3) % 1; ctx.beginPath(); ctx.arc(Math.sin(p * 6 + k) * 6, -70 - p * 40, 4 + p * 8, 0, Math.PI * 2); ctx.globalAlpha = 1 - p; ctx.fill(); ctx.globalAlpha = 1; } }
    }
    ctx.restore();
  }

  function drawPlayer(t) {
    const x = playerX(), gy = groundY();
    const wind = state === "charging" ? power : 0;
    ctx.save(); ctx.translate(x, gy);
    const bob = reduce ? 0 : Math.sin(t / 400) * 1;
    ctx.lineWidth = 2; ctx.strokeStyle = "#16140f";
    // legs
    ctx.fillStyle = "#2f6fde"; ctx.fillRect(-9, -22, 8, 22); ctx.strokeRect(-9, -22, 8, 22); ctx.fillRect(1, -22, 8, 22); ctx.strokeRect(1, -22, 8, 22);
    // torso
    ctx.fillStyle = "#16140f"; ctx.fillRect(-11, -46 + bob, 22, 25);
    ctx.fillStyle = "#e5372b"; ctx.font = "bold 11px Helvetica, Arial, sans-serif"; ctx.textAlign = "center"; ctx.fillText("U", 0, -29 + bob);
    // head
    ctx.fillStyle = "#f2c9a0"; ctx.fillRect(-10, -66 + bob, 20, 19); ctx.strokeRect(-10, -66 + bob, 20, 19);
    ctx.fillStyle = "#6b3f1f"; ctx.fillRect(-11, -70 + bob, 22, 7);
    ctx.fillStyle = "#16140f"; ctx.fillRect(-5, -59 + bob, 3, 4); ctx.fillRect(3, -59 + bob, 3, 4);
    // arm (winds back while charging)
    ctx.save(); ctx.translate(9, -42 + bob); ctx.rotate(-0.4 - wind * 2.2);
    ctx.fillStyle = "#16140f"; ctx.fillRect(0, -4, 18, 8);
    ctx.fillStyle = "#f2c9a0"; ctx.fillRect(16, -4, 6, 8);
    if (state === "idle" || state === "charging" || state === "landed") drawMagnet(22, 0, 0.55, 0);
    ctx.restore();
    ctx.restore();
  }

  function drawMagnet(x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.lineWidth = 10; ctx.strokeStyle = "#16140f"; ctx.lineCap = "butt";
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-16, -14); ctx.moveTo(16, 0); ctx.lineTo(16, -14); ctx.stroke();
    ctx.lineWidth = 7; ctx.strokeStyle = "#e5372b";
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-16, -8); ctx.moveTo(16, 0); ctx.lineTo(16, -8); ctx.stroke();
    ctx.strokeStyle = "#dfe3ea";
    ctx.beginPath(); ctx.moveTo(-16, -8); ctx.lineTo(-16, -15); ctx.moveTo(16, -8); ctx.lineTo(16, -15); ctx.stroke();
    ctx.restore();
  }

  function drawMeter() {
    if (state !== "charging") return;
    const x = playerX() - 34, gy = groundY(), h = 70, w = 10;
    ctx.fillStyle = "rgba(22,20,15,.85)"; ctx.fillRect(x - 2, gy - 90 - 2, w + 4, h + 4);
    ctx.fillStyle = "#fff6"; ctx.fillRect(x, gy - 90, w, h);
    ctx.fillStyle = power > 0.94 ? "#3fb56b" : "#f5c84b";
    ctx.fillRect(x, gy - 90 + h * (1 - power), w, h * power);
    ctx.fillStyle = "#3fb56b"; ctx.fillRect(x - 2, gy - 90 + h * 0.06 - 1, w + 4, 2);
  }

  function drawFlight(t) {
    if (!flight) return;
    const p = Math.min(1, (t - flight.start) / flight.dur);
    const e = p;
    const x = flight.sx + (flight.tx - flight.sx) * e;
    const peak = H * flight.apex;
    const y = flight.sy + (flight.ty - flight.sy) * e - Math.sin(Math.PI * e) * peak;
    // trail
    ctx.strokeStyle = flight.perfect ? "#3fb56b" : "#f5c84b"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath();
    for (let k = 0; k <= 30; k++) {
      const q = (k / 30) * e;
      const tx = flight.sx + (flight.tx - flight.sx) * q;
      const ty = flight.sy + (flight.ty - flight.sy) * q - Math.sin(Math.PI * q) * peak;
      k ? ctx.lineTo(tx, ty) : ctx.moveTo(tx, ty);
    }
    ctx.stroke();
    drawMagnet(x, y, 0.9, e * Math.PI * 3);
    if (p >= 1) land();
  }

  function drawLanded(t) {
    if (!landed) return;
    const a = Math.min(1, (t - landed.at) / 400);
    ctx.save(); ctx.translate(landed.x, landed.y - 6);
    ctx.globalAlpha = 0.35 * (1 - a * 0.5);
    ctx.fillStyle = landed.rarity.color;
    ctx.beginPath(); ctx.arc(0, -10, 14 + a * 16, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    drawMagnet(0, -6, 0.8, Math.PI);
    ctx.fillStyle = landed.rarity.color; ctx.strokeStyle = "#16140f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -22 - a * 6, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawParticles() {
    particles = particles.filter((p) => (p.life -= 0.02) > 0);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.12;
      ctx.globalAlpha = p.life; ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  function frame(t) {
    if (state === "charging") {
      const c = ((t - chargeStart) / 1100) % 2; // up then down
      power = c < 1 ? c : 2 - c;
    } else if (state !== "flying") power = 0;
    ctx.clearRect(0, 0, W, H);
    drawSky(t);
    drawField(t);
    drawLanded(t);
    drawPlayer(t);
    drawMeter();
    drawFlight(t);
    drawParticles();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return { summary: foundSummary, total: FACTS.length, power: () => power };
}
