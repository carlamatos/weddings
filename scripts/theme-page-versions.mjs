// Theme pictures (public/images/theme-pages/**) carry a fingerprint of their
// contents in their file name: champagne.webp is kept as
// champagne.3f9a1c2b7e.webp. A picture made again gets a new name, so no
// cache can keep showing the old one: Next's image optimizer keeps its
// resized copies for 31 days, browsers keep their own. Pages find the current
// name through app/lib/theme-page-versions.json (plain name → file name),
// read by app/lib/theme-page-src.ts.
//
// scripts/theme-page-shots.mjs saves new pictures under their plain name and
// runs this afterwards, which renames them and removes the older copies. On
// its own:
//   node scripts/theme-page-versions.mjs
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const pictures = join(root, 'public/images/theme-pages');
const out = join(root, 'app/lib/theme-page-versions.json');
const VERSIONED = /^(.*)\.([0-9a-f]{10})\.webp$/;

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : name.endsWith('.webp') ? [path] : [];
  });
}

const fingerprint = (path) => createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 10);
const key = (path) => relative(pictures, path).split(sep).join('/');

export function writeThemePageVersions() {
  // New pictures (plain names): renamed with their fingerprint, older copies removed.
  for (const path of files(pictures)) {
    const name = path.slice(dirname(path).length + 1);
    if (VERSIONED.test(name)) continue;
    const base = name.slice(0, -'.webp'.length);
    const named = join(dirname(path), `${base}.${fingerprint(path)}.webp`);
    for (const old of readdirSync(dirname(path))) {
      const m = old.match(VERSIONED);
      if (m && m[1] === base && join(dirname(path), old) !== named) unlinkSync(join(dirname(path), old));
    }
    renameSync(path, named);
  }
  // The list: plain name → current file name.
  const versions = {};
  for (const path of files(pictures).sort()) {
    const m = path.slice(dirname(path).length + 1).match(VERSIONED);
    if (!m) continue;
    versions[key(join(dirname(path), `${m[1]}.webp`))] = key(path);
  }
  writeFileSync(out, `${JSON.stringify(versions, null, 2)}\n`);
  return Object.keys(versions).length;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(`${writeThemePageVersions()} theme pictures → app/lib/theme-page-versions.json`);
}
