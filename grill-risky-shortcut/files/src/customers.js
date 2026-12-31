const db = require("./db");

const RANKS = [
  ["gold", 100_000],
  ["silver", 30_000],
  ["regular", 0],
];

// What the customer has spent so far, and the rank it gives.
async function customerSummary(customerId) {
  const orders = await db.find("orders", (o) => o.customerId === customerId && o.status === "paid");
  const spent = orders.reduce((sum, o) => sum + o.total, 0);
  return { spent, orders: orders.length, rank: RANKS.find(([, from]) => spent >= from)[0] };
}

module.exports = { customerSummary };
