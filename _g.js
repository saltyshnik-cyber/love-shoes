const fs = require("fs");
const f = process.argv[2];
const from = Number(process.argv[3] || 1);
const to = Number(process.argv[4] || 999999);
const lines = fs.readFileSync(f, "utf8").split("\n");
console.log("TOTAL LINES:", lines.length);
lines.slice(from - 1, to).forEach((line, i) => console.log(`${from + i}: ${line}`));
