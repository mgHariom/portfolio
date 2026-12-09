# SEC.LAB web

The SEC.LAB portfolio frontend is a React, TypeScript, and Vite application. It
loads published portfolio content from Sanity and falls back to local defaults
when CMS content is unavailable.

## Local development

Copy `.env.example` to `.env.local`, fill in the Sanity project settings, then
run:

```sh
npm install
npm run dev
```

The contact modal uses Web3Forms with client-side validation and a honeypot.
Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` to enable submissions. Without
this value, the modal offers the published contact email, if one is configured
in Sanity. No CAPTCHA service is required.

## Build and deployment

Run `npm run build` to type-check and create the production bundle. The
`public/_headers` file applies the CSP and security headers on Cloudflare Pages.
If deploying on another platform, configure equivalent response headers there;
Vite's development server does not apply the production header file.
