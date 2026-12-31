const test = require("node:test");
const assert = require("node:assert");
const { usePool } = require("../src/db");
const orders = require("../src/orders");

function fakePool(order) {
  const log = [];
  const client = {
    query: async (sql) => {
      log.push(sql.split(" ").slice(0, 2).join(" "));
      return { rows: sql.startsWith("select") ? [order] : [] };
    },
    release: () => log.push("release"),
  };
  usePool({ connect: async () => client });
  return log;
}

test("an open order can be cancelled", async () => {
  const log = fakePool({ id: 1, status: "open" });
  await orders.cancelOrder(1);
  assert.deepEqual(log.slice(-2), ["commit", "release"]);
});
