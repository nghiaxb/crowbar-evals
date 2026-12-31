const { tables } = require("./db");
const { findProduct } = require("./products");

function outOfStock() {
  return tables.stock.filter((row) => row.qty === 0).map((row) => row.sku);
}

function stockReport() {
  return tables.stock
    .filter((row) => row.qty > 0)
    .map((row) => {
      const product = findProduct(row.sku);
      return { name: product.name, pieces: row.qty, value: row.qty * product.price };
    });
}

module.exports = { outOfStock, stockReport };
