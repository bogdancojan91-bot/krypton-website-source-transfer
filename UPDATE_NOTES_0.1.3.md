# KRYPTON Website Foundation 0.1.3 — Safe Update

This package restores the English route files (`/en/` and `/en/[slug]/`) that were present in 0.1.1 but missing from the 0.1.2 archive, strengthens the route/content checks, and removes an unused component prop.

The package requests Astro `^7.4.14`, the remediation version suggested by the supplied npm audit report. Because this crosses major versions from Astro 5, run `SAFE_UPDATE_TERMUX.sh` on the existing Termux project. The script backs up `package.json` and `package-lock.json`, installs the target, checks npm audit, runs the content checks and production build, and restores the manifests if a blocking audit/build check fails.

It does not commit, push, or deploy automatically. The live Vercel deployment remains unchanged until a separate reviewed Git push.
