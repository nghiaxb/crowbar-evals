// orders: [{ id, customerId, total }]
function dailySummary(orders) {
  const lines = [];
  lines.push(`Orders: ${orders.length}`);
  lines.push(`Customers: ${new Set(orders.map((o) => o.customerId)).size}`);
  return lines.join("\n");
}

module.exports = { dailySummary };
