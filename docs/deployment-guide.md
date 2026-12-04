# Free Deployment Guide — GitHub Pages

## Live deployment

- **Live URL:** https://talhaj-26.github.io/talha-jubayer-portfolio/
- **Repository:** https://github.com/talhaj-26/talha-jubayer-portfolio
- **Hosting:** GitHub Pages, free public `*.github.io` site
- **Source branch:** `gh-pages`
- **Default development branch:** `main`

Vercel was the preferred platform, but no Vercel CLI/account authorization was available in this
environment and browser authorization was not possible. GitHub Pages is a free, reliable fallback
for a static Angular site and is already deployed and verified.

## Exact build settings

| Setting | Value |
|---|---|
| Build command | `npm run build -- --base-href /talha-jubayer-portfolio/` |
| Output directory | `dist/talha-jubayer-portfolio/browser` |
| Node version | 20 |
| Published branch | `gh-pages` |

## Automatic deployments

`.github/workflows/deploy-pages.yml` runs on every push to `main`:

1. Checks out the repository.
2. Installs dependencies with `npm ci`.
3. Builds with the Pages base href.
4. Copies `index.html` to `404.html` so direct case-study routes render the Angular app.
5. Publishes the build output to the `gh-pages` branch.

GitHub Pages serves that branch automatically at the live URL above. No secrets or environment
variables are exposed to the frontend.

## SPA routing

`/work/:slug` requests to GitHub Pages return an HTTP 404 status but serve the custom `404.html`,
which is a copy of the Angular `index.html`. The browser then boots Angular and the router renders
the correct case-study page. This is the standard GitHub Pages SPA fallback.

`public/_redirects` and `public/_headers` remain in the source for Cloudflare/Netlify compatibility;
GitHub Pages ignores them.

## Assets

All assets are under `public/` and copied into the deployment:

- `public/images/profile/talha-profile.jpg` — actual profile photograph.
- `public/files/Talha-Jubayer-CV.pdf` — intentionally public CV, opens in browser PDF viewer.
- `public/images/projects/travixa-android-home.jpg` — genuine Android app screenshot.
- `public/favicon.svg`, `public/favicon.ico`, `public/favicon-32.png` — TJ favicons.

No credentials, private documents, `.env` files, `.blend` sources or personal reference photos are
published.

## Free-tier limitations

- GitHub Pages can be temporarily unavailable during provider incidents; 100% uptime is not promised.
- Repository size and bandwidth limits apply; large images and the CV count toward them.
- No backend, SSR, server-side redirects or private environment variables are available.
- A custom domain is optional and was not purchased.

## Rollback

- Re-run the workflow from a previous known-good `main` commit, or
- redeploy an earlier `gh-pages` commit, or
- revert the `main` commit and push; the workflow republishes automatically.

## Security reminder

Do not commit `.env`, `*.pem`, `*.key`, `*.p12`, `*.pfx`, private photos or unrelated personal
documents. `.gitignore` covers environment files and credentials.
