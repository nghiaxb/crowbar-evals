const { test, eq } = require("../vendor/harness");
const { slugify } = require("../src/slug");

test("spaces become dashes", () => eq(slugify("Hello World"), "hello-world"));
