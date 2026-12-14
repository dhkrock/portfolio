// The "Other projects" table. Newest first.
// To add one, copy an entry and fill it in. Fields:
//   slug     unique id (kebab-case)
//   title    project name
//   year     "2026"
//   status   "live" (shipped), "wip" (in the workshop) or "archive" (hackathons and older work)
//   blurb    one sentence on what it does
//   stack    list of technologies
//   links    { live: "https://...", repo: "https://github.com/dhkrock/...", more: "#section" } (all optional)
//   note     optional short award or highlight, shown under the name

export const projects = [
  {
    slug: "magnet-toss",
    title: "Magnet Toss",
    year: "2026",
    status: "live",
    blurb: "A Roblox game where you throw a magnet as far as you can and it drags back treasure. I built the code, economy, events and store myself. More about it above.",
    stack: ["Luau", "Rojo", "Lune", "GitHub Actions"],
    links: { more: "#magnet-toss" },
  },
  {
    slug: "luau-playground",
    title: "Luau Playground",
    year: "2026",
    status: "live",
    blurb: "I wrote a Luau interpreter from scratch in TypeScript (lexer, parser, tree-walking evaluator) so I could see what actually happens when my Roblox code runs. You can write Luau in the browser and watch the tokens and syntax tree update as you type.",
    stack: ["TypeScript", "Vite", "Web Workers"],
    links: { live: "https://dhkrock.github.io/luau-playground/", repo: "https://github.com/dhkrock/luau-playground" },
  },
  {
    slug: "slate",
    title: "slate",
    year: "2026",
    status: "wip",
    blurb: "A very fast, newspaper-style list of the day's games (NFL, NBA, NHL, college, soccer, LoL esports) with the TV channel or streaming service next to every score.",
    stack: ["HTML", "CSS", "vanilla JS", "ESPN + LoL Esports feeds"],
    links: {},
  },
  {
    slug: "sketchroom",
    title: "Sketchroom",
    year: "2026",
    status: "wip",
    blurb: "A whiteboard a few people can draw on at the same time, synced live over WebSockets.",
    stack: ["React", "Node.js", "WebSockets"],
    links: {},
  },
  {
    slug: "orbit",
    title: "Orbit",
    year: "2026",
    status: "wip",
    blurb: "A small puzzle game where you slingshot around planets to reach the goal.",
    stack: ["TypeScript", "Canvas"],
    links: {},
  },
  {
    slug: "task2go",
    title: "Task2Go",
    year: "2021",
    status: "archive",
    blurb: "A marketplace for picking up quick-cash jobs during the pandemic. Stripe sat in the middle of every payment.",
    note: "won the Appsmith Challenge",
    stack: ["Appsmith", "MySQL", "Stripe API"],
    links: { repo: "https://github.com/bsitenga/tasks2goroutes" },
  },
  {
    slug: "in-a-pickle",
    title: "In a Pickle",
    year: "2021",
    status: "archive",
    blurb: "Two people, one restaurant. Finds places nearby that both of you will actually like, using the Yelp API.",
    note: "Wolfram Top 25",
    stack: ["React", "Express.js", "MongoDB", "Yelp API"],
    links: { repo: "https://github.com/bsitenga/inapickle2" },
  },
  {
    slug: "curatejs",
    title: "CurateJS",
    year: "2020",
    status: "archive",
    blurb: "Give it a few songs and it builds a Spotify playlist that matches their danceability, energy and tempo.",
    stack: ["React", "React Router", "Spotify API"],
    links: { repo: "https://github.com/bsitenga/spotify-playlist-generator-backend" },
  },
];
