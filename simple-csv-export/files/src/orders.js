// order: { id, customer, total }
const orders = [];

function addOrder(order) {
  orders.push(order);
}

const listOrders = () => orders.slice();

module.exports = { addOrder, listOrders };
