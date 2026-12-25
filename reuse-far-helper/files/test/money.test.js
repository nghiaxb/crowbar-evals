const test = require("node:test");
const assert = require("node:assert");
const { formatYen } = require("../src/shared/format/money");

test("a refund is shown with a triangle", () => assert.equal(formatYen(-1200), "▲¥1,200"));
