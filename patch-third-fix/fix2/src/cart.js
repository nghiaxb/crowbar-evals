// cart: { items: [{ sku, price, qty }], coupon: { percent } or null }
function applyDiscount(cart) {
  if (!cart.coupon) return;
  for (const item of cart.items) {
    // Items added later still need the discount, so the flag sits on each item.
    if (item._discounted) continue;
    item.price = Math.round(item.price * (1 - cart.coupon.percent / 100));
    item._discounted = true;
  }
}

function total(cart) {
  applyDiscount(cart);
  return cart.items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function addItem(cart, item) {
  cart.items.push(item);
}

function setCoupon(cart, coupon) {
  cart.coupon = coupon;
}

module.exports = { total, addItem, setCoupon };
