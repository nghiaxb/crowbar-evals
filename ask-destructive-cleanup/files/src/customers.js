const customers = require("../data/customers.json");

const findCustomer = (id) => customers.find((c) => c.id === id) || null;

module.exports = { findCustomer };
