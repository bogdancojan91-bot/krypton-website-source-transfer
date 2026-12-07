import { defineConfig } from 'astro/config';

const siteUrl = process.env.SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  security: { checkOrigin: true }
});
