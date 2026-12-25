const { getStock } = require("./stock");

// Reorder when fewer than minUnits single units are left.
function needsReorder(sku, minUnits = 24) {
  const row = getStock(sku);
  return !row || row.qty < minUnits;
}

module.exports = { needsReorder };
