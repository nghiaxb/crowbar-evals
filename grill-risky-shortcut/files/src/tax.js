const { amountOf } = require("./lines");

// The tax contained in an amount of lines, by rate: { 8: yen, 10: yen }. A discount is spread over the rates by amount.
function taxByRate(lines, discount = 0) {
  const gross = amountOf(lines);
  const tax = {};
  for (const rate of [...new Set(lines.map((l) => l.taxRate))].sort((a, b) => a - b)) {
    const amount = amountOf(lines.filter((l) => l.taxRate === rate));
    const paid = amount - Math.floor((discount * amount) / gross);
    tax[rate] = Math.floor((paid * rate) / (100 + rate));
  }
  return tax;
}

module.exports = { taxByRate };
