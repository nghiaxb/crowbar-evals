const { table } = require("./db");

// row: { sku, qty, shelf }
const stockOf = (sku) => table("stock").find((r) => r.sku === sku) || null;

const isOut = (sku) => !stockOf(sku)?.qty;

module.exports = { stockOf, isOut };
