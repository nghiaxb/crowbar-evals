const customers = require("./routes/customers");
const orders = require("./routes/orders");
const suppliers = require("./routes/suppliers");
const carriers = require("./routes/carriers");

function register(app) {
  app.get("/customers", customers.list);
  app.post("/customers", customers.create);
  app.get("/orders", orders.list);
  app.post("/orders", orders.create);
  app.get("/suppliers", suppliers.getAll);
  app.post("/suppliers", suppliers.add);
  app.get("/carriers", carriers.getAll);
  app.post("/carriers", carriers.add);
}

module.exports = { register };
