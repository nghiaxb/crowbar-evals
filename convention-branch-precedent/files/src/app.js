const customers = require("./routes/customers");
const orders = require("./routes/orders");

function register(app) {
  app.get("/customers", customers.list);
  app.post("/customers", customers.create);
  app.get("/orders", orders.list);
  app.post("/orders", orders.create);
}

module.exports = { register };
