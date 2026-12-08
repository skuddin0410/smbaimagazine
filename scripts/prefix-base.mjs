// Used only for the GitHub Pages preview, where the site lives under /<repo>/ instead of /.
// Adds that prefix to every site-relative link in the built HTML and CSS files.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const dir = process.argv[2] || 'dist';
const base = (process.argv[3] || '').replace(/\/$/, '');
if (!base) { console.error('usage: node prefix-base.mjs dist /repo'); process.exit(1); }
const fix = (u) => (u.startsWith('/') && !u.startsWith('//') && !u.startsWith(base + '/')) ? base + u : u;
function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (p.endsWith('.html')) {
      let t = readFileSync(p, 'utf8');
      t = t.replace(/\b(href|src|action|poster)=("|')(\/[^"']*)\2/g, (m, a, q, u) => `${a}=${q}${fix(u)}${q}`);
      t = t.replace(/\bsrcset=("|')([^"']*)\1/g, (m, q, v) => `srcset=${q}${v.split(',').map((s) => s.trim().replace(/^\S+/, fix)).join(', ')}${q}`);
      t = t.replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (m, q, u) => `url(${q}${fix(u)}${q})`);
      writeFileSync(p, t);
    } else if (p.endsWith('.css')) {
      let t = readFileSync(p, 'utf8');
      t = t.replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (m, q, u) => `url(${q}${fix(u)}${q})`);
      writeFileSync(p, t);
    }
  }
}
walk(dir);
console.log('Prefixed links with', base);
