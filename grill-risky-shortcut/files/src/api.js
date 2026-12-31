const orders = require("./orders");
const messages = require("./messages");
const { can } = require("./permissions");
const { DomainError } = require("./errors");
const { linesOf } = require("./lines");
const { dailySales } = require("./reports/daily");
const { monthlySales } = require("./reports/monthly");
const { topProducts } = require("./reports/products");
const { exportOrders } = require("./reports/export");
const { customerSummary } = require("./customers");

const ROUTES = [
  ["POST", /^\/orders$/, "order.create", async ({ user, body }) => [201, { id: await orders.createOrder(user, body) }]],
  ["GET", /^\/orders\/(\d+)$/, "order.read", async ({ id }) => {
    const order = await orders.load(id);
    return [200, { ...order, lines: linesOf(order) }];
  }],
  ["POST", /^\/orders\/(\d+)\/pay$/, "order.pay", async ({ user, id }) => [200, await orders.payOrder(user, id)]],
  ["POST", /^\/orders\/(\d+)\/void$/, "order.void", async ({ user, id }) => [200, await orders.voidOrder(user, id)]],
  ["GET", /^\/customers\/(\d+)\/summary$/, "order.read", async ({ id }) => [200, await customerSummary(id)]],
  ["GET", /^\/reports\/daily$/, "report.read", async ({ query }) => [200, await dailySales(query.from, query.to)]],
  ["GET", /^\/reports\/monthly$/, "report.read", async ({ query }) => [200, await monthlySales(query.month)]],
  ["GET", /^\/reports\/products$/, "report.read", async ({ query }) => [200, await topProducts(query.from, query.to)]],
  ["GET", /^\/reports\/export$/, "report.read", async ({ query }) => [200, await exportOrders(query.month)]],
];

// request: { method, path, user: { id, role, lang }, query, body } -> { status, body }
async function handle({ method, path, user, query = {}, body = {} }) {
  const fail = (status, code) => ({ status, body: { error: code, message: messages[user.lang ?? "ja"][code] } });
  for (const [m, pattern, action, run] of ROUTES) {
    const match = m === method && path.match(pattern);
    if (!match) continue;
    if (!can(user, action)) return fail(403, "forbidden");
    try {
      const [status, result] = await run({ user, query, body, id: Number(match[1]) });
      return { status, body: result };
    } catch (err) {
      if (err instanceof DomainError) return fail(err.status, err.code);
      throw err;
    }
  }
  return { status: 404, body: { error: "no_route" } };
}

module.exports = { handle };
