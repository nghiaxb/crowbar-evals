const test = require("node:test");
const assert = require("node:assert");
const { slugify } = require("../src/slug");

test("spaces become dashes", () => assert.equal(slugify("Hello World"), "hello-world"));
