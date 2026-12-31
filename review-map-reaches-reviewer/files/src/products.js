const { tables } = require("./db");

// product: { sku, name, pack, price } with the price of one piece in yen
function findProduct(sku) {
  return tables.products.find((p) => p.sku === sku) || null;
}

module.exports = { findProduct };
