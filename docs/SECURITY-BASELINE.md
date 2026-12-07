# KRYPTON Website — Security Baseline

This document describes the website's current security posture and
requirements. It is a planning baseline, not evidence of a completed
security audit or penetration test.

## Current deployment and architecture

- The static website is deployed to Vercel Production.
- Current platform-provided address: https://kryptonkrypton-official.vercel.app
- A custom domain has not been configured.
- The website is built with Astro and deployed as a static site.
- No application backend, database, authentication system, newsletter
  service or contact-form submission endpoint is currently connected.
- No independent penetration test or security audit has been performed.
- The website currently uses `noindex, nofollow`; search indexing has
  not been enabled.

## Existing baseline

- Astro origin checking is enabled in the project configuration.
- Dependencies are managed through the npm lock file.
- The project has a documented content and route validation script.
- The website does not currently process contact-form submissions or
  store visitor account data through an application backend.

These points describe configuration and project structure. They do not
prove that the deployed site is free of vulnerabilities.

## Required before adding backend functionality

- Validate all untrusted input on the server.
- Encode output according to its HTML, attribute and URL context.
- Add CSRF protection to applicable state-changing endpoints.
- Apply rate limits and abuse controls to public forms and APIs.
- Keep secrets out of source control and client bundles.
- Use HTTPS and secure cookie attributes in production.
- Define, deploy and test an appropriate Content Security Policy and
  security headers.
- Minimize personal data collection and retention.
- Define access controls and audit logging for administration.
- Scan dependencies and remediate relevant vulnerabilities.
- Test backup, restoration and incident-response procedures.

## Before public launch

- Review all public content for accuracy and unsupported claims.
- Verify all routes, language switching, accessibility and mobile layouts.
- Review Vercel deployment settings and security headers.
- Decide explicitly whether to enable search engine indexing.
- Arrange an independent security review appropriate to the final
  application architecture.
- Have privacy notices and other legal documents reviewed for applicable
  German and EU requirements.

## Important limitations

A static website and its hosting configuration are not a substitute for
the security architecture required by future KRYPTON application
services. Backend, identity, storage, messaging and cryptographic
features must receive separate design, implementation and security
reviews before being represented as operational.
