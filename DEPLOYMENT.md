# Temporary preview deployment — Vercel

This project is configured for a static Astro deployment on Vercel.

## Suggested temporary project name

`krypton-website`

If that Vercel project slug is available, the preview address can be:

`https://krypton-website.vercel.app`

The address is not reserved or verified until Vercel completes deployment. If unavailable, choose another project slug containing `krypton` and use the exact URL Vercel assigns.

## Vercel settings

- Framework preset: Astro (automatic detection)
- Root directory: `krypton-website` if importing the parent repository; otherwise the project root
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Node.js: 22.x recommended

`astro.config.mjs` reads `SITE_URL` first and otherwise uses Vercel's `VERCEL_URL` during deployment.

## Preview indexing

The site currently sends `noindex, nofollow` metadata. Keep this while the temporary preview is being reviewed. Do not remove it until the owner approves public indexing.

## Before launch

- Run `npm run check:content`.
- Run `npm run build` in an environment with dependencies installed.
- Open all 16 RU/EN routes and the 404 page.
- Check mobile navigation, language switching, keyboard access and page metadata.
- Complete security and legal review.
- Obtain owner approval before changing preview indexing or promoting to production.

No secrets or backend credentials are needed for this static starter.
