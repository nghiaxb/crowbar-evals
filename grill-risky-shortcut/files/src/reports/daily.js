const db = require("../db");
const { shopDay } = require("../days");

// [{ day, orders, sales }] for the shop days from..to (both included), days without a sale left out.
async function dailySales(from, to) {
  const days = new Map();
  for (const order of await db.find("orders", (o) => o.status === "paid")) {
    const day = shopDay(order.paidAt);
    if (day < from || day > to) continue;
    const row = days.get(day) ?? { day, orders: 0, sales: 0 };
    row.orders += 1;
    row.sales += order.total;
    days.set(day, row);
  }
  return [...days.values()].sort((a, b) => a.day.localeCompare(b.day));
}

module.exports = { dailySales };
