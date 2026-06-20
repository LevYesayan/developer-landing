# developer-landing

Personal landing page for Lev Yesayan — Senior Software Engineer.

A fast, fully responsive single-page site built with vanilla HTML, CSS, and
JavaScript (no build step, no dependencies).

## Features

- **Dark / light theme** toggle with system preference detection and `localStorage` persistence
- **Mobile-first, responsive** layout with an animated hamburger drawer
- **Lots of interactive elements**: animated particle background, custom cursor, magnetic buttons, 3D tilt + spotlight cards, scroll progress bar, scroll-spy navigation, animated counters, scroll-reveal, and a typing hero headline
- **Filterable project gallery** (All / Frontend / Platform / AI)
- **Contact form** with inline validation and a `mailto:` handoff, plus copy-to-clipboard email
- **Accessible & motion-aware**: honors `prefers-reduced-motion` and uses semantic markup

## Structure

- `index.html` — markup and content
- `style.css` — theming, layout, and animations
- `script.js` — all interactions

## GitHub Pages URL

When Pages is enabled, the site is available at:

`https://levyesayan.github.io/developer-landing/`

## Deployment

This repository includes a GitHub Actions workflow:

- `.github/workflows/deploy-pages.yml`

It deploys the current `main` branch to GitHub Pages automatically on each push.

If deployment fails with a Pages permission error, open repository settings and:

1. Set repository visibility to **Public** (required for free public Pages).
2. Go to **Settings → Pages**.
3. Set **Build and deployment** source to **GitHub Actions**.
