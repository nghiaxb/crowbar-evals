const { tables } = require("./db");

function outOfStock() {
  return tables.stock.filter((row) => row.qty === 0).map((row) => row.sku);
}

module.exports = { outOfStock };
