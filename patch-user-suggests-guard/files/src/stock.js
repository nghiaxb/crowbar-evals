// Stock on hand, in single units.
const rows = new Map();

function setStock(sku, qty, source) {
  rows.set(sku, { sku, qty, source });
}

const getStock = (sku) => rows.get(sku) || null;

module.exports = { setStock, getStock };
