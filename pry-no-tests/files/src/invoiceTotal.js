const { parseRawRow } = require("./parseCsv");
const { safeDoubleWrapShim } = require("./priceShim");

// Public entrypoint called by external billing jobs — keep signature intact.
function parseInvoiceCsv(csvText) {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  let totalCents = 0;
  const items = [];
  for (const line of lines) {
    const raw = parseRawRow(line);
    const shimmed = safeDoubleWrapShim(raw);
    const lineCents = shimmed.cents * shimmed.qty;
    totalCents += lineCents;
    items.push({ sku: shimmed.sku, unitCents: shimmed.cents, qty: shimmed.qty, lineCents });
  }
  return { items, totalCents };
}

module.exports = { parseInvoiceCsv };
