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
console.log('No broken links, and no email address written in any page (it is only revealed by the button).');
