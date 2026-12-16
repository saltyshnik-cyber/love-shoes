const fs = require('fs');
const css = fs.readFileSync('app/globals.css', 'utf8');
const marks = ['/* ---------- product grid ----------', '.badge {', '.cart-summary {', '/* ---------- mobile cart capsule'];
for (const m of marks) fs.writeFileSync('scripts/mark_' + marks.indexOf(m) + '.txt', String(css.indexOf(m)));
fs.writeFileSync('scripts/gap1.txt', css.slice(css.indexOf('/* ---------- product grid'), css.indexOf('.card-body {')));
fs.writeFileSync('scripts/gap2.txt', css.slice(css.indexOf('.cta-note'), css.indexOf('.delivery-opt {')));
