const { tables, queue } = require("./db");

function sendInvoice(no, now = new Date()) {
  const invoice = tables.invoices.find((i) => i.no === no);
  if (!invoice) throw new Error("not_found");
  queue.push({ type: "invoice-mail", no });
  invoice.sent_at = now.toISOString();
}

module.exports = { sendInvoice };
