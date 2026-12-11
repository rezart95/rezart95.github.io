# rezart95.github.io

The personal website of Rezart Abazi, Senior AI Engineer: production AI agents,
multi-agent systems, RAG and the projects behind them.

**Live:** https://rezart95.github.io/

## What it is

One hand-written page with no build step and no framework, laid out as a Swiss-grid
"annual report":

- **Cover** with an animated orbit system drawn in SVG, after the
  [GitHub profile banner](https://github.com/rezart95).
- **Current role** with its key figures, what was built, and earlier experience.
- **Projects**, each told through its agentic or RAG architecture.

It is also an installable PWA: add it to a phone's home screen and it works offline.

## Stack

- HTML, CSS and a little vanilla JavaScript, served as-is by GitHub Pages.
- Geist, self-hosted in `assets/fonts/`.
- `manifest.webmanifest`, `icons/` and a service worker (`sw.js`) for the PWA.

## Run it locally

```sh
python -m http.server 5500
```

Then open http://localhost:5500.

## Updating

- Every change to a shipped file needs a new `VERSION` in `sw.js`.
- When `styles.css` or `main.js` change, also bump their `?v=` in `index.html` and in
  the `CORE` list in `sw.js`.
- Pushing to `main` deploys the site.
- Copy and design decisions are recorded in `PRODUCT.md` and `DESIGN.md`.

## Contact

[LinkedIn](https://www.linkedin.com/in/rezart-abazi/) ·
[GitHub](https://github.com/rezart95) ·
[rezart392@gmail.com](mailto:rezart392@gmail.com)
