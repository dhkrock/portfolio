// Side projects shown in the "Side projects" grid.
// To add one, copy an entry and fill it in. Fields:
//   slug     unique id (kebab-case)
//   title    project name
//   year     "2026"
//   status   "live" (shipped), "wip" (in the workshop) or "archive" (hackathons and older work)
//   blurb    one sentence on what it does
//   metric   optional short stat shown as a highlight, e.g. "120 ms p95"
//   stack    list of technologies
//   links    { live: "https://...", repo: "https://github.com/dhkrock/..." } (either is optional)
//   media    optional image path, 16:10, e.g. "assets/projects/my-app.webp"
//   accent   optional placeholder colour when there's no image

export const projects = [
  {
    slug: "workshop-1",
    title: "New project, coming soon",
    year: "2026",
    status: "wip",
    blurb: "A full-stack build in the works. Check back soon.",
    stack: ["Spring Boot", "React", "AWS"],
    links: {},
    accent: "#9fc0ff",
  },
  {
    slug: "workshop-2",
    title: "New project, coming soon",
    year: "2026",
    status: "wip",
    blurb: "Another one on the bench. Ships before the next Winter Event ends.",
    stack: ["TypeScript", "Node.js"],
    links: {},
    accent: "#8fdcab",
  },
  {
    slug: "workshop-3",
    title: "New project, coming soon",
    year: "2026",
    status: "wip",
    blurb: "Something small, fast and a little bit playful.",
    stack: ["Python"],
    links: {},
    accent: "#ff8f84",
  },
  {
    slug: "task2go",
    title: "Task2Go",
    year: "2021",
    status: "archive",
    blurb: "A marketplace to request or post quick-cash services during the pandemic, with a Stripe-powered middleman checkout.",
    metric: "Appsmith Challenge winner",
    stack: ["Appsmith", "MySQL", "Stripe API"],
    links: { repo: "https://github.com/bsitenga/tasks2goroutes" },
    accent: "#f5c84b",
  },
  {
    slug: "in-a-pickle",
    title: "In a Pickle",
    year: "2021",
    status: "archive",
    blurb: "Recommends restaurants two people will both like, using their shared interests, geolocation and the Yelp API.",
    metric: "Wolfram Top 25",
    stack: ["React", "Express.js", "MongoDB", "Yelp API"],
    links: { repo: "https://github.com/bsitenga/inapickle2" },
    accent: "#8fdcab",
  },
  {
    slug: "curatejs",
    title: "CurateJS",
    year: "2020",
    status: "archive",
    blurb: "Generates and ranks Spotify playlists from a few seed songs, matching danceability, energy, tempo and genre.",
    stack: ["React", "React Router", "Spotify API"],
    links: { repo: "https://github.com/bsitenga/spotify-playlist-generator-backend" },
    accent: "#9fc0ff",
  },
];
