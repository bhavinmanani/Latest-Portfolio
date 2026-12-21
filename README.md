# Bhavin Manani — portfolio (EN/DE)

Personal portfolio: frontend development, software testing and data analytics.
Plain HTML, CSS and JavaScript, built with [Vite](https://vite.dev) and published on GitHub Pages.

- Live: https://bhavinmanani.github.io/Latest-Portfolio/ (English) · [`/de/`](https://bhavinmanani.github.io/Latest-Portfolio/de/) (German)
- Design concept and decisions: [`docs/01-research-and-design-concept.md`](docs/01-research-and-design-concept.md)

## Run it locally

Needs [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install      # once: installs Vite and the HTML validator
npm run dev      # local server with live reload: http://localhost:5173/Latest-Portfolio/
npm run build    # builds the final site into dist/
npm run preview  # serves dist/ to check the build
npm run check    # checks the HTML of all pages for errors
```

## How the project is organised

```
index.html              English homepage
de/index.html           German homepage (same structure, same section ids)
404.html                "Page not found"
vite.config.js          base path (/Latest-Portfolio/) and the three pages to build

css/main.css            imports every other CSS file, in order
css/base/               fonts, design tokens (colours, sizes), reset, typography
css/layout.css          section widths and spacing
css/components/         buttons, chips/tags, cards
css/sections/           one file per page section (header, hero, lens card, skills, …)
css/utilities.css       visually-hidden text, skip link
css/motion.css          scroll reveals, reduced-motion rules

js/main.js              starts each feature
js/modules/nav.js       mobile menu + highlighting the current section in the nav
js/modules/lens.js      Build / Test / Analyze tabs in the hero (keyboard accessible)
js/modules/filter.js    project filter
js/modules/reveal.js    fade-in on scroll
js/modules/contour.js   animated contour lines behind the hero (from v1)
js/modules/lang.js      EN ↔ DE switch keeps your place on the page

assets/fonts/           IBM Plex, self-hosted (no Google Fonts request)
assets/img/             profile photo in AVIF, WebP and JPEG (160 and 320 px)
public/                 copied as-is: favicon, share image, sitemap, cv/
branding/               LinkedIn banner and share-image sources (render-banner.sh)
.github/workflows/      automatic deployment to GitHub Pages
```

The page works without JavaScript: all content is in the HTML, and the scripts only add interaction.

## Links and the base path

The site lives in a sub-folder, `/Latest-Portfolio/`, set once as `base` in `vite.config.js`.
Vite adds that prefix to scripts, styles, images and fonts automatically.
For ordinary links in the HTML, write `%BASE_URL%` instead of `/`, for example `href="%BASE_URL%de/"`;
Vite replaces it with `/Latest-Portfolio/` in both `npm run dev` and the build.

## Changing text

Text lives directly in `index.html` (English) and `de/index.html` (German).
When you change one, change the other too. Both pages use the same section ids (`#about`, `#skills`, …),
which is what lets the language switch keep your place.

## Before going live: open TODOs

Search the HTML for `TODO`:

- [ ] Email address after `mailto:` (contact section, both pages)
- [ ] LinkedIn URL (contact section, both pages)
- [x] GitHub URL
- [ ] CV PDFs: `public/cv/Bhavin-Manani-CV-EN.pdf` and `public/cv/Bhavin-Manani-CV-DE.pdf`
- [ ] Project links: Power BI screenshots, food-ordering repository, v1 case study and repository

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. One-time: on GitHub open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Push to `main` (or open **Actions → Deploy to GitHub Pages → Run workflow**).
3. The site appears at https://bhavinmanani.github.io/Latest-Portfolio/ about a minute later.

The v1 portfolio stays at https://bhavinmanani.github.io/ — this repository doesn't change it.

## Checks run on this version

- HTML validator: `npm run check` (rules in `.htmlvalidate.json`), 0 errors on all pages. It also runs on every deploy, and a page with errors is not published.
- Lighthouse (mobile, production build): 100 for accessibility, best practices and SEO on both pages; performance 100 on repeat runs
- Keyboard: skip link, menu (Escape closes it), lens tabs (← → Home End), filter buttons, code samples (focusable, scroll sideways on small screens)
- No horizontal scrolling at 375 px wide
