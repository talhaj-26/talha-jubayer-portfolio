# Free Deployment Guide

**Recommended platform: Cloudflare Pages (free tier).** It serves static files, HTTPS, SPA fallback
and custom headers without a paid plan. No domain purchase is required; a `*.pages.dev` URL is
provided automatically.

Nothing has been deployed publicly. Repository changes and deployment require explicit permission.

## Prerequisites

- A GitHub/GitLab repository containing this project (not performed here).
- Node.js 20.x on the build machine (matches the local Node 20.20.2 used for verification).
- No paid services, domains or environment secrets.

## Exact build settings

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist/talha-jubayer-portfolio/browser` |
| Root directory | repository root |
| Node version | 20 |

## Steps (Cloudflare Pages)

1. Push the repository to your Git provider.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository and branch.
4. Set build command and output directory exactly as above.
5. Add environment variable `NODE_VERSION = 20` if the platform default differs.
6. Deploy. Cloudflare will build with `npm run build` and publish the `browser` directory.
7. Open the provided `*.pages.dev` URL and verify `/work/travixa` and a hard refresh of that route.

### SPA routing

`public/_redirects` is copied into the output by Angular and contains:

```
/* /index.html 200
```

This makes `/work/:slug` and all in-page routes resolve to the Angular app instead of a 404.

### Headers and caching

`public/_headers` is also copied into the output. It sets:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`

### Assets

All production assets are under `public/` and copied verbatim:

- `public/images/profile/talha-profile.jpg` — the actual professional profile photograph.
- `public/favicon.svg`, `public/favicon.ico` and `public/favicon-32.png` — TJ brand favicons.
- `public/_redirects`, `public/_headers` — hosting configuration.

To replace the photograph, put the new file in `public/images/profile/` and update `photoUrl` in
`src/app/data/profile.data.ts`. Sensitive local files are excluded by `.gitignore`.

## Alternative free platforms

### Netlify (free tier)

Same build command and output directory. `_redirects` and `_headers` are natively supported. No
extra configuration is needed. Free-tier build minutes and bandwidth apply.

### GitHub Pages (free tier)

Requires a base-href-aware build because Pages serves from a repository subpath:

```
npm run build -- --base-href /<repository-name>/
```

Publish `dist/talha-jubayer-portfolio/browser`. `_redirects` is ignored by GitHub Pages; copy
`index.html` to `404.html` after each build to support direct case-study routes. A custom domain is
optional and not required.

## Free-tier limitations

- Build minutes and bandwidth are capped; profile images and other assets count toward bandwidth.
- No backend, SSR, server-side redirects or environment secrets are available/needed.
- `*.pages.dev` / `netlify.app` subdomains are free; a custom domain would have to be supplied by you.
- Cache control on GitHub Pages is platform-managed and cannot use `_headers`.

## Rollback

- **Cloudflare Pages:** open the deployment history, choose the last known-good deployment and click
  **Rollback to this deployment**.
- **Netlify:** **Deploys** → select a previous deploy → **Publish deploy**.
- **GitHub Pages:** redeploy the previous known-good commit or revert the commit locally and push.
- Locally verify with `npm run build` before redeploying.

## Security reminder

Do not commit `.env`, `*.pem`, `*.key` or unrelated personal files. `.gitignore` covers environment
files and credentials. Do not expose repository secrets in client-side code; this project needs none.

No public deployment was performed as part of Task 10.
