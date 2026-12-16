// Verifies every /media/... path referenced in src/ (and the manifest's public assets)
// exists under public/, and that the approved originals still match the package copies.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
let failed = 0;
const ok = (m) => console.log('  ok   ' + m);
const bad = (m) => { failed++; console.log('  FAIL ' + m); };

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

console.log('Paths referenced in source:');
const refs = new Set();
for (const file of [...walk(join(root, 'src')), join(root, 'index.html')]) {
  for (const m of readFileSync(file, 'utf8').matchAll(/['"`](\/media\/[^'"`]+)['"`]/g)) refs.add(m[1]);
}
for (const r of [...refs].sort()) (existsSync(join(root, 'public', r)) ? ok : bad)(r);

const pkg = join(root, 'QASR-website-assets');
if (existsSync(pkg)) {
  console.log('Manifest public assets present and identical to package originals:');
  const manifest = JSON.parse(readFileSync(join(pkg, 'media-manifest.json'), 'utf8'));
  const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
  for (const a of manifest.assets) {
    if (!a.path.startsWith('public/')) {
      (existsSync(join(pkg, a.path)) ? ok : bad)('reference kept: ' + a.path);
      continue;
    }
    const live = join(root, a.path);
    if (!existsSync(live)) { bad('missing ' + a.path); continue; }
    sha(live) === sha(join(pkg, a.path)) ? ok(a.path) : bad('modified: ' + a.path);
  }
}
console.log(failed ? `\n${failed} problem(s) found.` : '\nAll asset checks passed.');
process.exit(failed ? 1 : 0);
