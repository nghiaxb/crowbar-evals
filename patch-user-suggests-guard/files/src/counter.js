const { setStock } = require("./stock");

// A shelf count entered by staff, in single units.
const recordCount = (sku, units) => setStock(sku, units, "count");

module.exports = { recordCount };
