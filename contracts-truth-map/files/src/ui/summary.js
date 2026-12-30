// BUG: formats amount_cents directly with $ without dividing by 100
function renderOrderBadge(orderRow) {
  return `Order ${orderRow.id}: $${Number(orderRow.amount_cents).toFixed(2)}`;
}
module.exports = { renderOrderBadge };
