// Origin defect: strips "$" but leaves commas ("1,200.50") so Number("1,200.50") became NaN,
// which led previous authors to stack shims downstream instead of parsing cleanly here.
function parseRawRow(line) {
  const [sku, rawPrice, qtyStr] = line.trim().split(";");
  const cleaned = String(rawPrice || "").replace("$", "").trim();
  return {
    sku,
    rawPrice,
    maybeNumber: Number(cleaned),
    qty: Number(qtyStr || 1),
    isPreNormalizedFlag: false,
  };
}

module.exports = { parseRawRow };
