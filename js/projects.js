// The "Other projects" table. Newest first.
// To add one, copy an entry and fill it in. Fields:
//   slug     unique id (kebab-case)
//   title    project name
//   year     "2026"
//   status   "live" (shipped), "wip" (in the workshop) or "archive" (hackathons and older work)
//   blurb    one sentence on what it does
//   stack    list of technologies
//   links    { live: "https://...", repo: "https://github.com/dhkrock/..." } (either is optional)
//   note     optional short award or highlight, shown under the name

export const projects = [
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
