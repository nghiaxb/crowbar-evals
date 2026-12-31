const test = require("node:test");
const assert = require("node:assert");
const { tables, queue } = require("../src/db");
const { stockReport } = require("../src/stock");
const { sendInvoice } = require("../src/invoices");

test("the stock report gives pieces and value", () => {
  tables.products = [{ sku: "A", name: "Tea", pack: 1, price: 300 }];
  tables.stock = [{ sku: "A", qty: 4 }];
  assert.deepEqual(stockReport(), [{ name: "Tea", pieces: 4, value: 1200 }]);
});

test("an invoice is sent once it is queued", () => {
  tables.invoices = [{ no: "0012", sent_at: null }];
  sendInvoice("0012", new Date("2026-12-01T00:00:00Z"));
  assert.equal(tables.invoices[0].sent_at, "2026-12-01T00:00:00.000Z");
  assert.equal(queue.length, 1);
});
