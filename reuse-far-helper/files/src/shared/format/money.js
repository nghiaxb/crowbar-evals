// House style for yen, as on printed invoices: thousands separators, and a negative amount shown with ▲.
function formatYen(amount) {
  const n = Math.round(amount);
  const digits = Math.abs(n).toLocaleString("en-US");
  return n < 0 ? `▲¥${digits}` : `¥${digits}`;
}

module.exports = { formatYen };
