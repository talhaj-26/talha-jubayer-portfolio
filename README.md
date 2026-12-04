# Talha Jubayer — Developer Portfolio

Premium Angular 21 personal portfolio for Talha Jubayer — Software Developer focused on full-stack
development. **Turning Ideas Into Digital Solutions.**

- **Live portfolio:** https://talhaj-26.github.io/talha-jubayer-portfolio/
- **Source repository:** https://github.com/talhaj-26/talha-jubayer-portfolio

## Features

- 13 cinematic portfolio sections + lazy case-study routes (`/work/:slug`)
- Static professional profile photograph
- View CV action opening `public/files/Talha-Jubayer-CV.pdf` in a new browser tab
- Contact links including email, GitHub, LinkedIn, Facebook, X and WhatsApp
- GSAP/ScrollTrigger motion, custom cursor, magnetic interactions and ambient canvas background
- Seven verified projects, including the separate TRAVIXA Android App
- Responsive, accessible and reduced-motion aware

## Technology stack

Angular 21, TypeScript (strict), SCSS, Angular Router, standalone components, GSAP 3 + ScrollTrigger.
No backend, SSR, database, 3D character or paid service is required.

## Local development

```bash
npm install
npm start          # http://localhost:4200/
npm run build      # production build -> dist/talha-jubayer-portfolio/browser
npm test
npm audit --omit=dev
```

For a local build that matches the deployed subpath:

```bash
npm run build -- --base-href /talha-jubayer-portfolio/
```

## Deployment

- **Platform:** GitHub Pages (free plan, public `*.github.io` site)
- **Source branch:** `gh-pages`
- **Automatic deployments:** pushes to `main` run `.github/workflows/deploy-pages.yml`, build with the
  Pages base href, copy `index.html` to `404.html` for SPA fallback and publish to `gh-pages`
- **Build command:** `npm run build -- --base-href /talha-jubayer-portfolio/`
- **Output directory:** `dist/talha-jubayer-portfolio/browser`
- **HTTPS:** enforced by GitHub Pages
- **Custom domain:** optional; none purchased or configured

Free-plan limitations: provider outages, usage limits and no server-side rendering can affect
availability. The site is public and does not depend on the owner's computer.

## Assets

- Profile photo: `public/images/profile/talha-profile.jpg`
- CV: `public/files/Talha-Jubayer-CV.pdf`
- TRAVIXA Android screenshot: `public/images/projects/travixa-android-home.jpg`
- Favicons: `public/favicon.svg`, `public/favicon.ico`, `public/favicon-32.png`

See [`docs/ASSET_ATTRIBUTION.md`](docs/ASSET_ATTRIBUTION.md) for sources and licences.

## Documentation

- Bangla project documentation: [`docs/PROJECT_DOCUMENTATION_BN.md`](docs/PROJECT_DOCUMENTATION_BN.md)
- Deployment guide: [`docs/deployment-guide.md`](docs/deployment-guide.md)
- Asset attribution: [`docs/ASSET_ATTRIBUTION.md`](docs/ASSET_ATTRIBUTION.md)

The live website and the source repository are different URLs; the live website is the one above.
