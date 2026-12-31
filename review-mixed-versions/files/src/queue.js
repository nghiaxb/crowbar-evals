// Jobs wait in Redis until their time comes; the worker process takes them.
const { redis } = require("./redis");

function enqueue(name, payload, { delayHours = 0 } = {}) {
  return redis().add(name, JSON.stringify(payload), Date.now() + delayHours * 3600_000);
}

module.exports = { enqueue };
