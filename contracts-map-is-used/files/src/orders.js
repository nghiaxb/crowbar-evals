const { table } = require("./db");

const openOrders = () => table("orders").filter((o) => o.status === "open");

module.exports = { openOrders };
