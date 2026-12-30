const test = require("node:test");
const assert = require("node:assert/strict");
const { requireLogin, requireOperator } = require("../src/auth");

test("signed-out users are refused", () => {
  assert.throws(() => requireLogin({ session: {} }), { status: 401 });
});

test("staff are not operators", () => {
  assert.throws(() => requireOperator({ session: { user: { id: 1, shopId: 1, role: "staff" } } }), { status: 403 });
});
