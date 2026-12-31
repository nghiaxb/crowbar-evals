const db = require("../db");
const { shopMonth } = require("../days");
const { linesOf } = require("../lines");
const { taxByRate } = require("../tax");

// { month, sales, tax: { rate: yen } }, the figures of the tax return.
async function monthlySales(month) {
  const report = { month, sales: 0, tax: { 8: 0, 10: 0 } };
  for (const order of await db.find("orders", (o) => o.status === "paid" && shopMonth(o.paidAt) === month)) {
    report.sales += order.total;
    for (const [rate, yen] of Object.entries(taxByRate(linesOf(order), order.discount))) report.tax[rate] += yen;
  }
  return report;
}

module.exports = { monthlySales };
