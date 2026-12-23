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
console.log(`Counts agree: ${slugs.length} projects on the home number, the Projects page, the pages and the sitemap.`);
console.log('No broken links, and no email address written in any page (it is only revealed by the button).');
