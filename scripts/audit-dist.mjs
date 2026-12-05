// Link & asset integrity audit for the built site (dist/)
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, resolve, dirname, posix } from 'node:path';

const root = resolve(process.argv[2] || 'dist');
const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (name.endsWith('.html')) htmlFiles.push(p);
  }
})(root);

const issues = [];
const checked = new Set();

function resolveHref(htmlFile, href) {
  if (!href) return null;
  if (/^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('data:') || href.startsWith('#')) return 'skip';
  const [pathOnly] = href.split('#');
  const [pure, query] = pathOnly.split('?');
  void query;
  if (pure === '') return 'skip';
  let target;
  if (pure.startsWith('/')) target = join(root, pure);
  else target = resolve(dirname(htmlFile), pure);
  // directory URL -> index.html
  let candidate = target;
  if (!existsSync(candidate)) {
    if (existsSync(candidate + '.html')) candidate = candidate + '.html';
    else if (existsSync(join(target, 'index.html'))) candidate = join(target, 'index.html');
  }
  return candidate;
}

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const rel = file.slice(root.length + 1);
  const attrRe = /(?:href|src|srcset)\s*=\s*"([^"]*)"/g;
  let m;
  const attrs = [];
  while ((m = attrRe.exec(html))) attrs.push(m[1]);
  for (const raw of attrs) {
    for (const part of raw.split(',')) {
      const href = part.trim().split(/\s+/)[0];
      const res = resolveHref(file, href);
      if (res === 'skip' || res === null) continue;
      const key = rel + ' -> ' + href;
      if (checked.has(key)) continue;
      checked.add(key);
      if (!existsSync(res)) issues.push(`BROKEN in ${rel}: "${href}"`);
    }
  }
}

// JSON-LD sanity: parse every ld+json block
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const rel = file.slice(root.length + 1);
  const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  while ((m = ldRe.exec(html))) {
    try { JSON.parse(m[1]); } catch (e) { issues.push(`Invalid JSON-LD in ${rel}: ${e.message}`); }
  }
  // duplicate id check
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]);
  const dupes = ids.filter((v, i) => ids.indexOf(v) !== i);
  if (dupes.length) issues.push(`Duplicate IDs in ${rel}: ${[...new Set(dupes)].join(', ')}`);
}

console.log(`HTML files audited: ${htmlFiles.length}`);
console.log(`Unique internal references checked: ${checked.size}`);
if (issues.length) {
  console.log(`\nISSUES (${issues.length}):`);
  for (const i of issues) console.log(' - ' + i);
  process.exit(1);
} else {
  console.log('No broken internal links, assets, JSON-LD errors, or duplicate IDs.');
}