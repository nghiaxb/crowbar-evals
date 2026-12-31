// The lines of an order in today's form, also for orders written by the old desk.
const linesOf = (order) =>
  order.lines.map(({ qty, ...line }) => ({ ...line, quantity: line.quantity ?? qty, taxRate: line.taxRate ?? 10 }));

const amountOf = (lines) => lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

module.exports = { linesOf, amountOf };
