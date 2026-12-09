# SEC.LAB Portfolio

SEC.LAB is a cybersecurity portfolio built as a small monorepo: a React/Vite
website in `web/` and a Sanity Studio CMS in `studio/`.

## Architecture

- **Website (`web/`)** — React, TypeScript, Vite, Tailwind CSS, and Framer
  Motion. The single-page app contains the hero, featured projects, security
  labs, skills, timeline, contact modal, and project detail drawer.
- **CMS (`studio/`)** — Sanity Studio. `siteSettings` stores the global hero,
  resume, email, and social links. Project, skill-group, and timeline documents
  supply the portfolio content.
- **Data flow** — `web/src/lib/sanity.queries.ts` contains GROQ queries;
  `web/src/hooks/` fetches public, published data through Sanity's CDN. The
  browser client has no Sanity API token, and the UI has local fallback content
  when the CMS is unavailable.
- **Project drawer** — Opens from a project card and syncs its slug to the
  `?project=` query parameter. Project links, including GitHub, are configured
  per document using its `repoUrl` field.

## Local development

### Website

```sh
cd web
cp .env.example .env.local
npm install
npm run dev
```

Set `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` in `web/.env.local`.
`VITE_WEB3FORMS_ACCESS_KEY` is optional and enables the contact form; the form
also has client-side validation and a honeypot. No CAPTCHA service is required.

### Sanity Studio

```sh
cd studio
npm install
npm run dev
```

The Studio is configured for Sanity project `q9upelo4`, dataset `production`,
and the hosted Studio name `sec-lab-portfolio`. Sign in with the Sanity CLI
account authorized for that project before deploying.

## Validation

From each package directory, run:

```sh
npm run build
```

The website's `npm run build` also runs the TypeScript project build. The
website's `npm run lint` runs Oxlint.

## Lighthouse

Run Lighthouse against the final production origin:

```sh
npx lighthouse https://your-production-domain --only-categories=performance,accessibility,best-practices,seo
```

The local preview must use an origin in the Sanity CORS allowlist to avoid
blocked CMS requests being reported as browser console errors. The allowed
development origin is `http://localhost:5173`; add the deployed HTTPS origin
before the release audit.

## Deployment

### Website on Cloudflare Pages

Cloudflare Pages is the documented target because `web/public/_headers` defines
the production security headers in Cloudflare's format.

1. Connect the repository in Cloudflare Pages.
2. Set the project root to `web`.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Configure the website environment variables listed above in the Pages
   project settings.
5. Add the final HTTPS website origin to the Sanity project's CORS allowlist.
   Keep the development origin limited to `http://localhost:5173`.

For Vercel or another host, configure the same response headers in that
platform's deployment settings; Cloudflare's `_headers` file is not applied
there.

### Sanity Studio

After confirming the `sec-lab-portfolio` Studio hostname is available and the
CLI is authenticated, deploy from `studio/` with:

```sh
npm run deploy
```

The configured Studio URL is `https://sec-lab-portfolio.sanity.studio`. Add the
final website origin to Sanity CORS before relying on live CMS data. Deployment
requires the project owner's Sanity account and is not run automatically by
the local build.

## Security notes

- Keep Sanity public reads token-free; never add a write token to a `VITE_`
  variable or frontend source.
- `web/public/_headers` sets the CSP, frame restrictions, content-type
  protection, referrer policy, and permissions policy for Cloudflare Pages.
- External links use `noopener noreferrer`; CMS rich text is rendered through
  Portable Text components rather than HTML injection.
