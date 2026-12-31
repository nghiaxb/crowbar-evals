const db = require("./db");
const clock = require("./clock");

// Every action that changes an order leaves a row here.
function log(user, action, orderId, detail = {}) {
  return db.insert("audit", { userId: user.id, action, orderId, detail, at: clock.now() });
}

module.exports = { log };
