# Pradeep Kumar — cinematic portfolio

Plain HTML, CSS and JavaScript with one WebGL shader for the hero. No framework, no build step.

## Run it

You need a local server (browsers block ES modules from `file://`). Pick one:

```bash
npx serve . -l 5173          # Node
python -m http.server 5173   # Python
```

Then open http://localhost:5173. Add `?t=end` to the URL to skip the intro animation.

## Edit your content

Everything is in `index.html`:

| What | Where |
| --- | --- |
| Name in the hero | `text` option in `src/main.js` (`startHero(...)`) and the `<h1>` fallback in `index.html` |
| Role, tagline, location | `.hero__meta` and `.hero__foot` |
| Experience | `<ol class="tl">` — one `<li class="tl__item">` per role |
| Projects | `<div class="cards">` — one `<article class="card">` per project |
| Skills | `.skills__grid` |
| Contact links, resume | `#contact` section; resume is `public/Pradeep-Kumar-Resume.pdf` |
| Accent colour | `--ember` and `--ember2` at the top of `src/styles/app.css` |

### Project screenshots

Each card tries to load a cover image and falls back to a generated gradient if it isn't there.
Drop a 16:9 JPG into `public/projects/` with one of these names:

`marketspark.jpg`, `vinayak.jpg`, `arii.jpg`, `inventory-portal.jpg`, `fan-engagement.jpg`

(The browser console shows 404s for any that are missing; that is expected and harmless.)

### To do before publishing

- Check the Freelance entry (May 2024 – Feb 2025) says what you want.
- Add project screenshots.

## Deploy

Upload the whole folder to Netlify, Vercel, GitHub Pages or Cloudflare Pages. No build command needed.

## Files

```
index.html            all content
src/main.js           scroll reveals, counters, timeline dial, card tilt
src/hero.js           WebGL hero (name burn-in, sparks, grain, cursor distortion)
src/styles/app.css    all styling
public/fonts          Anton + Oswald (open-source, SIL OFL)
```
