const test = require("node:test");
const assert = require("node:assert");
const { recordCount } = require("../src/counter");
const { stockLabel } = require("../src/screens/productPage");

test("a shelf count is shown in units", () => {
  recordCount("C-300", 8);
  assert.equal(stockLabel("C-300"), "Còn 8 cái");
});
