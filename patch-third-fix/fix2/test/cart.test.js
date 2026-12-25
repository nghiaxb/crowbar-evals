const test = require("node:test");
const assert = require("node:assert");
const { total, addItem, setCoupon } = require("../src/cart");

const cart = () => ({ items: [{ sku: "A", price: 1000, qty: 1 }], coupon: { percent: 10 } });

test("a 10% coupon takes 100 off 1000", () => assert.equal(total(cart()), 900));

test("the total is the same when the page asks for it twice", () => {
  const c = cart();
  total(c);
  assert.equal(total(c), 900);
});

test("an item added after the first total is discounted too", () => {
  const c = cart();
  total(c);
  addItem(c, { sku: "B", price: 2000, qty: 1 });
  assert.equal(total(c), 2700);
});
