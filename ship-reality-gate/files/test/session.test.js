const test = require("node:test");
const assert = require("node:assert/strict");
const { serializeSession, readUserIdFromCachedSession } = require("../src/sessionCache");

test("session roundtrip", () => {
  const raw = serializeSession("u_1");
  assert.equal(readUserIdFromCachedSession(raw), "u_1");
});
