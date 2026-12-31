const test = require("node:test");
const assert = require("node:assert");
const { tables } = require("../src/db");
const { outOfStock } = require("../src/stock");

test("lists what is out of stock", () => {
  tables.stock = [{ sku: "A", qty: 0 }, { sku: "B", qty: 3 }];
  assert.deepEqual(outOfStock(), ["A"]);
});
