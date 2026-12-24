// Checks that every internal link and file in the built site exists.  Run after: npm run build
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dist = fileURLToPath(new URL('../dist', import.meta.url));
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const pages = walk(dist).filter((f) => f.endsWith('.html'));
const cfg = readFileSync(fileURLToPath(new URL('../src/site.config.ts', import.meta.url)), 'utf8');
const myEmail = (cfg.match(/email:\s*'([^']+)'/) || [])[1] || '';
const bad = [];
let checked = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    checked++;
    const target = join(dist, decodeURIComponent(url), url.endsWith('/') ? 'index.html' : '');
    if (!existsSync(target)) bad.push(`${page.slice(dist.length)} -> ${url}`);
  }
  if (/[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(html) || (myEmail && html.includes(myEmail))) bad.push(`${page.slice(dist.length)} has an email address written in it`);
}
console.log(`${pages.length} pages, ${checked} internal links checked.`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
// Keep every count in step: project files, home number, project cards, pages, sitemap, config.
const root = fileURLToPath(new URL('..', import.meta.url));
const slugs = readdirSync(join(root, 'src/content/projects/en')).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => f.slice(0, -3));
const home = readFileSync(join(dist, 'index.html'), 'utf8');
const homeCount = Number((home.match(/data-count="(\d+)">\d+<\/span><\/strong><span>Working projects/) || [])[1]);
const cards = new Set([...readFileSync(join(dist, 'projects/index.html'), 'utf8').matchAll(/href="\/projects\/([a-z0-9-]+)\/"/g)].map((m) => m[1]));
const astroCfg = readFileSync(join(root, 'astro.config.mjs'), 'utf8');
const mism = [];
if (homeCount !== slugs.length) mism.push(`home page says ${homeCount} working projects but there are ${slugs.length} project files`);
for (const s of slugs) {
  if (!cards.has(s)) mism.push(`${s}: missing from the Projects page`);
  if (!existsSync(join(dist, 'projects', s, 'index.html'))) mism.push(`${s}: page not built`);
  if (!astroCfg.includes(`'${s}'`)) mism.push(`${s}: not listed in customPages in astro.config.mjs (sitemap)`);
}
if (cards.size !== slugs.length) mism.push(`Projects page shows ${cards.size} cards but there are ${slugs.length} project files`);
if (mism.length) { console.error(mism.join('\n')); process.exit(1); }
// Certifications: the page, the cards, the numbers on Home and About, the pictures and the sitemap must agree.
const certsSrc = readFileSync(join(root, 'src/content/en/certifications.ts'), 'utf8');
const certIds = [...certsSrc.matchAll(/^\s+id:\s*'([a-z0-9-]+)'/gm)].map((m) => m[1]);
const certImages = [...certsSrc.matchAll(/^\s+image:\s*'([^']+)'/gm)].map((m) => m[1]);
const certPage = readFileSync(join(dist, 'certifications/index.html'), 'utf8');
const certCards = [...certPage.matchAll(/<li class="cert reveal" id="([a-z0-9-]+)"/g)].map((m) => m[1]);
const certMism = [];
if (certCards.length !== certIds.length) certMism.push(`Certifications page shows ${certCards.length} cards but there are ${certIds.length} entries`);
if (new Set(certIds).size !== certIds.length) certMism.push('two certifications share the same id');
for (const f of certImages) if (!existsSync(join(root, 'src/assets/certificates', f))) certMism.push(`certification picture missing: ${f}`);
for (const [name, file] of [['About', 'about/index.html'], ['Home', 'index.html']]) {
  const n = Number((readFileSync(join(dist, file), 'utf8').match(/(\d+) certifications/) || [])[1]);
  if (n !== certIds.length) certMism.push(`${name} says ${n} certifications but there are ${certIds.length}`);
}
if (!readFileSync(join(dist, 'sitemap-0.xml'), 'utf8').includes('/certifications/')) certMism.push('Certifications page is not in the sitemap');
if (certMism.length) { console.error(certMism.join('\n')); process.exit(1); }
console.log(`Certifications agree: ${certIds.length} on the page, the About and Home numbers, with every picture present.`);
console.log(`Counts agree: ${slugs.length} projects on the home number, the Projects page, the pages and the sitemap.`);
console.log('No broken links, and no email address written in any page (it is only revealed by the button).');
