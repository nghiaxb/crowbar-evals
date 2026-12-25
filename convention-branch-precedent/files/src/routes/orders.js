const { ok, fail } = require("../http/respond");
const { missingField } = require("../http/validate");
const { table } = require("../db");

function list(req, res) {
  return ok(res, table("orders"));
}

function create(req, res) {
  const missing = missingField(req.body, ["customer_id", "total"]);
  if (missing) return fail(res, 422, `${missing}_required`);
  const row = { id: table("orders").length + 1, customer_id: req.body.customer_id, total: req.body.total };
  table("orders").push(row);
  return ok(res, row);
}

module.exports = { list, create };
