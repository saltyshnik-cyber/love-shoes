const fs = require('fs');
const css = fs.readFileSync('app/globals.css', 'utf8');
const set = new Set();
for (const m of css.matchAll(/\.([a-zA-Z][a-zA-Z0-9_-]*)/g)) set.add(m[1]);
const names = [...set].sort();
fs.writeFileSync('scripts/classes.txt', names.join('\n'));
