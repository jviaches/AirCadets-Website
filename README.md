# 170 Red River Air Cadet Squadron — Website

Static one-page site for 170 Red River Air Cadet Squadron (Winnipeg, MB), hosted on GitHub Pages.

Live site: https://jviaches.github.io/AirCadets-Website/

## Structure

```
index.html            # the page
assets/css/styles.css # all styles (colours are CSS variables in :root)
assets/js/main.js     # mobile menu + footer year
assets/fonts/         # self-hosted Inter + Montserrat (licenses in LICENSES.txt)
assets/img/           # favicon; put crest, photos and sponsor logos here
design/               # original design mockup export (reference only)
.nojekyll             # serve files as-is on GitHub Pages
```

No build step, no dependencies. Open `index.html` in a browser to preview.

## Editing content

- Text in `[SQUARE BRACKETS]` is placeholder copy — search for `[` in `index.html` and replace.
- Image placeholders are `<div class="slot …">` elements. Replace each with an `<img>`, e.g.
  `<img class="slot--dark" src="assets/img/hero.jpg" alt="Cadets at a glider" style="border-radius:8px;object-fit:cover">`.
- The crest placeholders are `<div class="crest">`; swap for `<img src="assets/img/crest.png" alt="" width="56" height="56">`.
- Accent colour: change `--accent` in `assets/css/styles.css`.

## Publishing (GitHub Pages)

1. Push to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch `main`, folder `/ (root)` → Save.
3. The site appears at `https://jviaches.github.io/AirCadets-Website/` within a minute or two.

For a custom domain, add it under Settings → Pages and create a `CNAME` file containing the domain.
