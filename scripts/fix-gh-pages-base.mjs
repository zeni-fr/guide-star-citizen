import fs from 'node:fs';
import path from 'node:path';

const base = (process.argv[2] || '/guide-star-citizen').replace(/\/+$/, '');
const distDir = path.resolve('dist');

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else if (entry.name.endsWith('.html')) results.push(full);
  }
  return results;
}

const escapedBase = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const attrRegex = new RegExp(
  `(href|src|data-next-href|data-lightbox-src)="(\/(?!\/|${escapedBase.slice(1)}\/)(?:[^"]*))"`,
  'g'
);
const metaRefreshRegex = new RegExp(
  `content="0;url=(\/(?!\/|${escapedBase.slice(1)}\/)(?:[^"]*))"`,
  'gi'
);
const jsonHrefRegex = new RegExp(
  `"href":"(\/(?!\/|${escapedBase.slice(1)}\/)(?:[^"]*))"`,
  'g'
);

let updatedFiles = 0;
for (const file of walk(distDir)) {
  const original = fs.readFileSync(file, 'utf8');
  let next = original.replace(attrRegex, (_, attr, url) => `${attr}="${base}${url}"`);
  next = next.replace(metaRefreshRegex, (_, url) => `content="0;url=${base}${url}"`);
  next = next.replace(jsonHrefRegex, (_, url) => `"href":"${base}${url}"`);
  if (next !== original) {
    fs.writeFileSync(file, next, 'utf8');
    updatedFiles++;
  }
}

console.log(`Rewrote root-relative paths with base "${base}" in ${updatedFiles} HTML files.`);
