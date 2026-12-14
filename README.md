# daniel kim · portfolio

Personal site for Daniel Kim, full-stack engineer. Plain HTML, CSS and JavaScript: no framework, no build step.

## Run it locally

```sh
python3 -m http.server 8080
# open http://localhost:8080
```

(Opening `index.html` straight from disk won't work, because the scripts are ES modules.)

## What's where

| Path | What it holds |
| --- | --- |
| `index.html` | All the page content: hero, selected work, experience, contact |
| `css/style.css` | Styles. Colours and fonts are CSS variables at the top |
| `js/projects.js` | **The side projects grid.** Add a project by adding an entry here |
| `js/toss.js` | The hold-to-throw magnet mini game in the hero, and the facts it pulls back |
| `js/main.js` | Clock, carousel, project cards, filters, copy-email button, scroll reveals |
| `assets/` | Images (Magnet Toss screenshots and icon). Put project screenshots in `assets/projects/` |

## Adding a side project

Open `js/projects.js`, copy an entry and fill it in. `status` is `live`, `wip` or `archive`; the filter buttons hide themselves when a status has no projects. A 16:10 screenshot (`media`) makes the card shine; without one the card shows a coloured placeholder.

## Deploying

`.github/workflows/pages.yml` publishes the site to GitHub Pages on every push to `main`. Turn it on once under **Settings → Pages → Source: GitHub Actions**. GitHub Pages is free for public repositories; a private one needs a paid plan, or use Vercel/Netlify/Cloudflare Pages (import the repo, no build command, output directory `.`).

To use your own domain, add it under Settings → Pages → Custom domain and point a CNAME record at `dhkrock.github.io`.
