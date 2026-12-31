const db = require("../db");
const { shopDay } = require("../days");

const COLUMNS = ["order", "day", "customer", "status", "discount", "total"];

// The month's paid orders as CSV, for the accounting office.
async function exportOrders(month) {
  const orders = await db.find("orders", (o) => o.status === "paid" && shopDay(o.paidAt).startsWith(month));
  const rows = orders.map((o) => [o.id, shopDay(o.paidAt), o.customerId, o.status, o.discount, o.total]);
  return [COLUMNS, ...rows].map((r) => r.join(",")).join("\n") + "\n";
}

module.exports = { exportOrders };
