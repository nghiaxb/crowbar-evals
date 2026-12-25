const test = require("node:test");
const assert = require("node:assert");
const { pushPrice } = require("../src/push");

test("a successful push returns the body", async () => {
  const client = { post: async () => ({ status: 200, body: { ok: true } }) };
  assert.deepEqual(await pushPrice(client, "A", 100), { ok: true });
});
