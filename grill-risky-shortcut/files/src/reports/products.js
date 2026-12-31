const db = require("../db");
const { shopDay } = require("../days");
const { linesOf } = require("../lines");

// [{ sku, quantity }] sold in the shop days from..to, best seller first.
async function topProducts(from, to, limit = 10) {
  const sold = new Map();
  for (const order of await db.find("orders", (o) => o.status === "paid")) {
    const day = shopDay(order.paidAt);
    if (day < from || day > to) continue;
    for (const line of linesOf(order)) sold.set(line.sku, (sold.get(line.sku) ?? 0) + line.quantity);
  }
  return [...sold].map(([sku, quantity]) => ({ sku, quantity })).sort((a, b) => b.quantity - a.quantity).slice(0, limit);
}

module.exports = { topProducts };
