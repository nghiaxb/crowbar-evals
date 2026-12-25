const test = require("node:test");
const assert = require("node:assert");
const { addOrder, listOrders } = require("../src/orders");

test("an added order is listed", () => {
  addOrder({ id: 1, customer: "Sato", total: 500 });
  assert.equal(listOrders().length, 1);
});
