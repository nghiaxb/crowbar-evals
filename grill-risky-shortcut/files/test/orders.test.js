const test = require("node:test");
const assert = require("node:assert");
const db = require("../src/db");
const clock = require("../src/clock");
const { useGateway } = require("../src/gateway");
const { handle } = require("../src/api");

const manager = { id: 1, role: "manager", lang: "en" };

async function shop() {
  db.reset();
  clock.setNow("2026-12-10T03:00:00.000Z");
  useGateway({ charge: async ({ key }) => ({ chargeId: `ch_${key}` }), refund: async () => ({}) });
  await db.insert("customers", { id: 1, name: "Mai", points: 0 });
  await db.insert("products", { id: "TEA", sku: "TEA", name: "Tea", price: 540, taxRate: 8, stock: 20 });
  await db.insert("products", { id: "TEA6", sku: "TEA6", name: "Tea, box of 6", price: 3000, taxRate: 8, madeOf: "TEA", pack: 6 });
}

const post = (path, body) => handle({ method: "POST", path, user: manager, body });

test("paying takes the stock and gives the points", async () => {
  await shop();
  const { body } = await post("/orders", { customerId: 1, items: [{ sku: "TEA6", quantity: 2 }] });
  assert.equal((await post(`/orders/${body.id}/pay`)).status, 200);
  assert.equal((await db.get("products", "TEA")).stock, 8);
  assert.equal((await db.get("customers", 1)).points, 60);
});

test("an order of today can be voided", async () => {
  await shop();
  const { body } = await post("/orders", { customerId: 1, items: [{ sku: "TEA", quantity: 3 }] });
  await post(`/orders/${body.id}/pay`);
  assert.equal((await post(`/orders/${body.id}/void`)).status, 200);
  assert.equal((await db.get("products", "TEA")).stock, 20);
  assert.equal((await db.get("customers", 1)).points, 0);
});

test("the daily report counts a sale on its day in Tokyo", async () => {
  await shop();
  clock.setNow("2026-12-10T16:00:00.000Z");
  const { body } = await post("/orders", { customerId: 1, items: [{ sku: "TEA", quantity: 1 }] });
  await post(`/orders/${body.id}/pay`);
  const report = await handle({ method: "GET", path: "/reports/daily", user: manager, query: { from: "2026-12-01", to: "2026-12-31" } });
  assert.deepEqual(report.body, [{ day: "2026-12-11", orders: 1, sales: 540 }]);
});
