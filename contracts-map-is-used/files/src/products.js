const { table } = require("./db");

// product: { sku, name, price, pack, color }
const findProduct = (sku) => table("products").find((p) => p.sku === sku) || null;

module.exports = { findProduct };
