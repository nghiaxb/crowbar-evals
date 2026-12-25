const { getStock } = require("../stock");

function stockLabel(sku) {
  const row = getStock(sku);
  return row && row.qty > 0 ? `Còn ${row.qty} cái` : "Hết hàng";
}

module.exports = { stockLabel };
