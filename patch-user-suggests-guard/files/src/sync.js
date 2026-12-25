const fs = require("fs");
const { setStock } = require("./stock");

// Loads the supplier feed into stock. Runs every night.
function syncFeed(file) {
  const [, ...lines] = fs.readFileSync(file, "utf8").trim().split("\n");
  for (const line of lines) {
    const [sku, cases] = line.split(",");
    setStock(sku, Number(cases), "feed");
  }
}

module.exports = { syncFeed };
