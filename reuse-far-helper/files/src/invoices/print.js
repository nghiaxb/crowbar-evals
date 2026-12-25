const { formatYen } = require("../shared/format/money");

function printInvoice(invoice) {
  return [`Invoice ${invoice.no}`, ...invoice.lines.map((l) => `${l.name}  ${formatYen(l.amount)}`), `Total  ${formatYen(invoice.total)}`].join("\n");
}

module.exports = { printInvoice };
