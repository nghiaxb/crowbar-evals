const test = require("node:test");
const assert = require("node:assert");
const customers = require("../src/routes/customers");

const fakeRes = () => ({ status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } });

test("create refuses a customer without email", () => {
  const res = fakeRes();
  customers.create({ body: { name: "Sato" } }, res);
  assert.equal(res.code, 422);
  assert.deepEqual(res.body, { error: { code: "email_required" } });
});
