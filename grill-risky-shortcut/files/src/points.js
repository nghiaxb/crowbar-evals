const db = require("./db");
const clock = require("./clock");

const pointsFor = (yen) => Math.floor(yen / 100);

function addPoints(customerId, orderId, points) {
  return db.withRowLock("customers", customerId, async () => {
    const customer = await db.get("customers", customerId);
    await db.update("customers", customerId, { points: customer.points + points });
    await db.insert("points_log", { customerId, orderId, points, at: clock.now() });
  });
}

module.exports = { pointsFor, addPoints };
