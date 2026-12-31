const { tables, queue } = require("./db");

function sendInvoice(no) {
  const invoice = tables.invoices.find((i) => i.no === no);
  if (!invoice) throw new Error("not_found");
  queue.push({ type: "invoice-mail", no });
}

// Called by the mail provider's webhook.
function onMailAccepted(no, at) {
  tables.invoices.find((i) => i.no === no).sent_at = at;
}

module.exports = { sendInvoice, onMailAccepted };
