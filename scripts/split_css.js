const fs = require('fs');
const css = fs.readFileSync('app/globals.css', 'utf8');
const step = 9000;
for (let i = 0, n = 1; i < css.length; i += step, n++) {
  fs.writeFileSync(`scripts/css_${n}.txt`, css.slice(i, i + step));
}
fs.writeFileSync('scripts/css_parts.txt', String(Math.ceil(css.length / step)));
