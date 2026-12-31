const db = require("./db");
const clock = require("./clock");
const audit = require("./audit");
const gateway = require("./gateway");
const { DomainError } = require("./errors");
const { shopDay } = require("./days");
const { linesOf, amountOf } = require("./lines");
const { takeStock, returnStock } = require("./stock");
const { pointsFor, addPoints } = require("./points");

async function load(id) {
  const order = await db.get("orders", id);
  if (!order) throw new DomainError("not_found", 404);
  return order;
}

async function createOrder(user, { customerId, items, discount = 0 }) {
  const lines = [];
  for (const [i, { sku, quantity }] of items.entries()) {
    const product = await db.get("products", sku);
    if (!product || !Number.isInteger(quantity) || quantity < 1) throw new DomainError("invalid", 422);
    lines.push({ id: i + 1, sku, name: product.name, price: product.price, quantity, taxRate: product.taxRate });
  }
  const total = amountOf(lines) - discount;
  if (!lines.length || total < 0) throw new DomainError("invalid", 422);
  const id = await db.insert("orders", { customerId, status: "open", lines, discount, total, placedAt: clock.now() });
  await audit.log(user, "order.create", id);
  return id;
}

function payOrder(user, id) {
  return db.withRowLock("orders", id, async () => {
    const order = await load(id);
    if (order.status !== "open") throw new DomainError("not_open", 409);
    for (const line of linesOf(order)) await takeStock(line);
    const { chargeId } = await gateway.charge({ amount: order.total, key: `order-${id}` }).catch(() => {
      throw new DomainError("gateway_failed", 502);
    });
    const pointsEarned = pointsFor(order.total);
    await db.update("orders", id, { status: "paid", chargeId, pointsEarned, paidAt: clock.now() });
    await addPoints(order.customerId, id, pointsEarned);
    await audit.log(user, "order.pay", id, { total: order.total });
  });
}

// Undoes an order paid today, as if it had never been.
function voidOrder(user, id) {
  return db.withRowLock("orders", id, async () => {
    const order = await load(id);
    if (order.status !== "paid") throw new DomainError("not_paid", 409);
    if (shopDay(order.paidAt) !== shopDay(clock.now())) throw new DomainError("too_late", 409);
    await gateway.refund({ chargeId: order.chargeId, amount: order.total, key: `void-${id}` }).catch(() => {
      throw new DomainError("gateway_failed", 502);
    });
    await db.update("orders", id, { status: "void" });
    for (const line of linesOf(order)) await returnStock(line);
    await addPoints(order.customerId, id, -order.pointsEarned);
    await audit.log(user, "order.void", id);
  });
}

module.exports = { load, createOrder, payOrder, voidOrder };
