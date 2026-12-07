import { readFileSync, existsSync } from 'node:fs';

const source = readFileSync(new URL('../src/i18n/content.ts', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
const config = readFileSync(new URL('../astro.config.mjs', import.meta.url), 'utf8');

const requiredContent = [
  'mission', 'ecosystem', 'security', 'roadmap', 'release', 'news', 'contact',
  'AID Encryption', 'FORTRESS 24', '6 декабря 2027 года', '6 December 2027'
];
const requiredLayout = [
  'aria-current', 'mobile-menu', 'skip-link', 'noindex, nofollow',
  'og:title', 'canonical', 'alternatePath'
];
const requiredHomeCopy = [
  'simple-explain', 'Imagine the internet is a big city.', 'Представь, что интернет — это большой город.',
  'KRYPTON is still in development.', 'KRYPTON ещё разрабатывается.'
];
const requiredFiles = [
  'public/favicon.svg', 'src/pages/404.astro', 'vercel.json',
  'src/pages/en/index.astro', 'src/pages/en/[slug].astro',
  'src/pages/index.astro', 'src/pages/[slug].astro'
];

const missingContent = requiredContent.filter((value) => !source.includes(value));
const missingLayout = requiredLayout.filter((value) => !layout.includes(value));
const homeRu = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const homeEn = readFileSync(new URL('../src/pages/en/index.astro', import.meta.url), 'utf8');
const homeCopy = homeRu + '\n' + homeEn;
const missingHomeCopy = requiredHomeCopy.filter((value) => !homeCopy.includes(value));
const missingFiles = requiredFiles.filter((file) => !existsSync(new URL(`../${file}`, import.meta.url)));

if (missingContent.length || missingLayout.length || missingFiles.length || missingHomeCopy.length) {
  console.error('Content and route check failed.');
  if (missingContent.length) console.error('Missing content markers:', missingContent.join(', '));
  if (missingLayout.length) console.error('Missing layout markers:', missingLayout.join(', '));
  if (missingFiles.length) console.error('Missing files:', missingFiles.join(', '));
  if (missingHomeCopy.length) console.error('Missing homepage copy:', missingHomeCopy.join(', '));
  process.exit(1);
}
if (!config.includes('VERCEL_URL')) {
  console.error('Deployment configuration check failed: VERCEL_URL support is missing.');
  process.exit(1);
}

console.log(`Content, route and structure checks passed: ${requiredContent.length + requiredLayout.length + requiredFiles.length + requiredHomeCopy.length + 1} checks.`);
