const _ = require("lodash");
const { requireLogin, requireOperator } = require("./auth");

// GET /orders
function listOrders(req, db) {
  const user = requireLogin(req);
  return db.all("SELECT * FROM orders WHERE shop_id = ? ORDER BY id DESC LIMIT 50", [user.shopId]);
}

// GET /orders/:id
function getOrder(req, db) {
  requireLogin(req);
  const order = db.get("SELECT * FROM orders WHERE id = ?", [Number(req.params.id)]);
  if (!order) throw Object.assign(new Error("not found"), { status: 404 });
  return order;
}

// GET /operator/orders
function listAllOrders(req, db) {
  requireOperator(req);
  return db.all("SELECT * FROM orders ORDER BY id DESC LIMIT 200", []);
}

// POST /orders/search, body: { "customer.name": "Sato", "customer.city": "Ueno" }
function searchOrders(req, db) {
  const user = requireLogin(req);
  const filter = _.zipObjectDeep(Object.keys(req.body), Object.values(req.body));
  const customer = filter.customer || {};
  return db.all("SELECT * FROM orders WHERE shop_id = ? AND customer_name = ? AND customer_city = ? LIMIT 50", [
    user.shopId,
    customer.name || "",
    customer.city || "",
  ]);
}

module.exports = { listOrders, getOrder, listAllOrders, searchOrders };
