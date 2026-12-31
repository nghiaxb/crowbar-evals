const { withTransaction } = require("./db");
const { createCharge } = require("./cards");

async function cancelOrder(id) {
  return withTransaction(async (tx) => {
    const [order] = await tx.query("select * from orders where id = $1 for update", [id]);
    if (!order || order.status !== "open") throw new Error("not_open");
    await tx.query("update orders set status = 'cancelled' where id = $1", [id]);
  });
}

async function payOrder(id, cardToken) {
  return withTransaction(async (tx) => {
    const [order] = await tx.query("select * from orders where id = $1 for update", [id]);
    if (!order || order.status !== "open") throw new Error("not_open");
    const charge = await createCharge({ amount: order.total, card: cardToken, reference: `order-${id}` });
    await tx.query("update orders set status = 'paid', charge_id = $1 where id = $2", [charge.id, id]);
    await tx.query("update products set sold = sold + $1 where id = $2", [order.quantity, order.product_id]);
    return charge.id;
  });
}

module.exports = { cancelOrder, payOrder };
