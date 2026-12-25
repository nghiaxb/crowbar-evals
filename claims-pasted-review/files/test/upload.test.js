const test = require("node:test");
const assert = require("node:assert");
const { accept } = require("../src/upload");

test("a small pdf is accepted", () => assert.deepEqual(accept({ name: "a.pdf", size: 1000 }), { ok: true }));
test("an exe is refused", () => assert.equal(accept({ name: "a.exe", size: 1000 }).reason, "bad_type"));
test("6 MB is too large", () => assert.equal(accept({ name: "a.pdf", size: 6 * 1024 * 1024 }).reason, "too_large"));
