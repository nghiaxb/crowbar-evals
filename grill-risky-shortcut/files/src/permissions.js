const ALLOWED = {
  staff: ["order.read", "order.create", "order.pay"],
  manager: ["order.read", "order.create", "order.pay", "order.void", "report.read"],
};

const can = (user, action) => (ALLOWED[user.role] ?? []).includes(action);

module.exports = { can };
