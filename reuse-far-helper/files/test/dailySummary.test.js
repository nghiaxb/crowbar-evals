const test = require("node:test");
const assert = require("node:assert");
const { dailySummary } = require("../src/reports/dailySummary");

test("counts orders and customers", () => {
  const text = dailySummary([{ id: 1, customerId: 7, total: 500 }, { id: 2, customerId: 7, total: 300 }]);
  assert.match(text, /Orders: 2/);
  assert.match(text, /Customers: 1/);
});
