// Projects, rendered by main.js. Order here is the order on the page.
// Fields:
//   slug, title, year, kind   short label like "Roblox game"
//   blurb    one or two plain sentences
//   points   a few things worth knowing (optional)
//   stack    list of technologies
//   media    screenshot, 16:10, in assets/projects/
//   panel    background colour behind the screenshot, taken from the project itself
//   links    { live, repo } (both optional)

export const projects = [
  {
    slug: "magnet-toss",
    title: "Magnet Toss",
    year: "2026",
    kind: "Roblox game",
    blurb: "Throw a magnet as far as you can and it drags back a treasure from wherever it lands. Most of it is junk. Sometimes it's a Mythic. I built the whole thing: code, economy, live events and the store.",
    points: [
      "60 treasures across 10 zones and two worlds, about 16,000 lines of Luau",
      "The server decides every throw. The client only reports how full the meter was",
      "Game rules are plain functions with unit tests that run in GitHub Actions on every push",
      "A small simulator paces the economy: Space in about a week, the Black Hole in about a month",
    ],
    stack: ["Luau", "Rojo", "Lune", "GitHub Actions"],
    media: "assets/projects/magnet-toss.webp",
    panel: "#2b7de0",
    links: { live: "https://www.roblox.com/games/108227229063180/Magnet-Toss", liveLabel: "Play on Roblox", repo: "https://github.com/dhkrock/magnet-toss" },
  },
  {
    slug: "luau-playground",
    title: "Luau Playground",
    year: "2026",
    kind: "Interpreter",
    blurb: "I wrote a Luau interpreter from scratch in TypeScript so I could see what actually happens when my Roblox code runs. Write Luau in the browser and watch the tokens and syntax tree update as you type.",
    points: [
      "Lexer, recursive-descent parser and tree-walking evaluator, no Lua underneath",
      "Closures, varargs, metatables, string interpolation and most of the standard library",
      "Runs in a Web Worker so a runaway loop never freezes the page",
    ],
    stack: ["TypeScript", "Vite", "Web Workers"],
    media: "assets/projects/luau-playground.webp",
    panel: "#efe9dd",
    links: { live: "https://dhkrock.github.io/luau-playground/", repo: "https://github.com/dhkrock/luau-playground" },
  },
  {
    slug: "orbit",
    title: "Orbit",
    year: "2026",
    kind: "Puzzle game",
    blurb: "A gravity-slingshot puzzle game with no engine. Fling a probe past planets, moons and bodies that push you away, and land it on the target.",
    points: [
      "Ten hand-made levels drawn like plates in an old star atlas",
      "A brute-force solver tries every launch on every level",
      "The tests replay the solver's answers, so an impossible level can't ship",
    ],
    stack: ["TypeScript", "Canvas", "Vite"],
    media: "assets/projects/orbit.webp",
    panel: "#0e1a2e",
    links: { live: "https://dhkrock.github.io/orbit/", repo: "https://github.com/dhkrock/orbit" },
  },
  {
    slug: "sketchroom",
    title: "Sketchroom",
    year: "2026",
    kind: "Realtime app",
    blurb: "A shared whiteboard where everyone in a room draws on the same board at once, with live cursors.",
    points: [
      "Edits merge the same way whatever order they arrive in, so there's no locking",
      "Reconnects and resyncs on its own after a dropped connection",
      "WebSocket server in Node, ready to deploy with Docker",
    ],
    stack: ["React", "TypeScript", "Node.js", "WebSockets"],
    media: "assets/projects/sketchroom.webp",
    panel: "#2f5d4b",
    links: { live: "https://dhkrock.github.io/sketchroom/", repo: "https://github.com/dhkrock/sketchroom" },
  },
  {
    slug: "slate",
    title: "slate",
    year: "2026",
    kind: "Web app",
    blurb: "A fast, newspaper-style list of the day's games, from the NFL to CS2, with the TV channel or stream next to every score.",
    points: [
      "Pulls from ESPN, LoL Esports and PandaScore through a small Cloudflare Worker",
      "No framework and no web fonts, so it loads instantly",
      "Keyboard shortcuts for days, search and your own channels",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Workers"],
    media: "assets/projects/slate.webp",
    panel: "#f4f1ea",
    links: { live: "https://dhkrock.github.io/slate/", repo: "https://github.com/dhkrock/slate" },
  },
];

// Older hackathon builds, shown as a short list.
export const hackathons = [
  {
    title: "Task2Go",
    year: "2021",
    note: "won the Appsmith Challenge",
    blurb: "A marketplace for picking up quick-cash jobs during the pandemic, with Stripe in the middle of every payment.",
    stack: ["Appsmith", "MySQL", "Stripe API"],
    repo: "https://github.com/bsitenga/tasks2goroutes",
  },
  {
    title: "In a Pickle",
    year: "2021",
    note: "Wolfram Top 25",
    blurb: "Two people, one restaurant. Finds places nearby that both of you will actually like.",
    stack: ["React", "Express.js", "MongoDB", "Yelp API"],
    repo: "https://github.com/bsitenga/inapickle2",
  },
  {
    title: "CurateJS",
    year: "2020",
    blurb: "Give it a few songs and it builds a Spotify playlist that matches their danceability, energy and tempo.",
    stack: ["React", "Spotify API"],
    repo: "https://github.com/bsitenga/spotify-playlist-generator-backend",
  },
];
