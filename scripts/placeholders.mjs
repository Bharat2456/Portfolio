// Lists every [ADD] placeholder left in your files.  Run:  npm run placeholders
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
let total = 0;
const files = [...walk(join(root, 'src/content')), join(root, 'src/site.config.ts'), ...walk(join(root, 'src/assets/screenshots'))];
for (const file of files) {
  if (file.includes('_TEMPLATE')) continue;
  const hits = readFileSync(file, 'utf8').split(/\r?\n/)
    .map((line, i) => [i + 1, line.trim()]).filter(([, l]) => l.includes('[ADD'));
  if (!hits.length) continue;
  console.log(`\n${relative(root, file)}`);
  for (const [n, line] of hits) console.log(`  line ${n}: ${line.slice(0, 100)}`);
  total += hits.length;
}
console.log(total ? `\n${total} lines still have placeholders.` : '\nNo placeholders left.');
