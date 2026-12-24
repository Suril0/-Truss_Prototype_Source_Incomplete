const fs = require('fs');
const path = require('path');

const repoRoot = 'C:/Users/anshk/.gemini/antigravity/scratch/Truss';
const tokens = JSON.parse(fs.readFileSync(path.join(repoRoot, 'design-tokens.json'), 'utf8'));
const css = fs.readFileSync(path.join(repoRoot, 'dist/app.css'), 'utf8');
const tokenCss = fs.readFileSync(path.join(repoRoot, 'dist/tokens.css'), 'utf8');
const js = fs.readFileSync(path.join(repoRoot, 'dist/app.js'), 'utf8');

const allowedHex = new Set();
const walk = (obj) => {
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (val && typeof val === 'object') {
      if (typeof val['$value'] === 'string' && /^#[0-9a-f]{6}$/i.test(val['$value'])) {
        allowedHex.add(val['$value'].toUpperCase());
      } else {
        walk(val);
      }
    }
  }
};
walk(tokens);

const hexCounts = {};
for (const m of css.matchAll(/#[0-9a-f]{6}\b/gi)) {
  const h = m[0].toUpperCase();
  hexCounts[h] = (hexCounts[h] || 0) + 1;
}
const offSystemHex = Object.entries(hexCounts)
  .filter(([h]) => !allowedHex.has(h))
  .sort((a, b) => b[1] - a[1]);

const jsHexCounts = {};
for (const m of js.matchAll(/#[0-9a-f]{6}\b/gi)) {
  const h = m[0].toUpperCase();
  if (!allowedHex.has(h)) jsHexCounts[h] = (jsHexCounts[h] || 0) + 1;
}

const smallFonts = {};
for (const m of css.matchAll(/font-size\s*:\s*([\d.]+)px/gi)) {
  const sz = parseFloat(m[1]);
  if (sz < 12) smallFonts[sz + 'px'] = (smallFonts[sz + 'px'] || 0) + 1;
}

const transAll = (css.match(/transition\s*:\s*all\b/gi) || []).length;

const definedVars = new Set([
  ...[...tokenCss.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map(m => m[1]),
  ...[...css.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map(m => m[1])
]);
const usedVars = [...css.matchAll(/var\((--[a-z0-9-]+)/gi)].map(m => m[1]);
const undefinedVars = [...new Set(usedVars.filter(v => !definedVars.has(v)))];

console.log('=== TRUSS DESIGN SYSTEM DRIFT AUDIT ===');
console.log('Allowed token hexes (' + allowedHex.size + '):', [...allowedHex].join(', '));
console.log('Off-system hexes in app.css (' + offSystemHex.length + ' unique, ' + offSystemHex.reduce((s, [, c]) => s + c, 0) + ' total occurrences):');
console.log(offSystemHex.slice(0, 25));
console.log('Off-system hexes in app.js:', Object.entries(jsHexCounts).sort((a, b) => b[1] - a[1]));
console.log('Sub-12px font-sizes in app.css:', smallFonts);
console.log('transition: all occurrences:', transAll);
console.log('Undefined CSS var() references:', undefinedVars);
