const { ok, fail } = require("../http/respond");
const { missingField } = require("../http/validate");
const { table } = require("../db");

function list(req, res) {
  return ok(res, table("customers"));
}

function create(req, res) {
  const missing = missingField(req.body, ["name", "email"]);
  if (missing) return fail(res, 422, `${missing}_required`);
  const row = { id: table("customers").length + 1, name: req.body.name, email: req.body.email };
  table("customers").push(row);
  return ok(res, row);
}

module.exports = { list, create };
