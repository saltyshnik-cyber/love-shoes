["lib/products.js", "app/page.js"].forEach(function (file) {
  const fs = require("fs");
  let text = fs.readFileSync(file, "utf8");
  for (let i = 1; i <= 14; i++) {
    const from = "products/p" + String(i).padStart(2, "0") + ".jpg";
    const to = "products/vk" + String(i).padStart(2, "0") + ".jpg";
    text = text.split(from).join(to);
  }
  fs.writeFileSync(file, text);
});
console.log("paths updated");
