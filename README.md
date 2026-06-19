# developer-landing

Personal landing page for Lev Yesayan.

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
