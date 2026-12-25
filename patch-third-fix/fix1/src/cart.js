// cart: { items: [{ sku, price, qty }], coupon: { percent } or null }
function applyDiscount(cart) {
  if (!cart.coupon) return;
  // Already applied on an earlier call.
  if (cart.discounted) return;
  for (const item of cart.items) {
    item.price = Math.round(item.price * (1 - cart.coupon.percent / 100));
  }
  cart.discounted = true;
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
