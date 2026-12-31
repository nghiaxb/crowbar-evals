const { withTransaction } = require("./db");

async function cancelOrder(id) {
  return withTransaction(async (tx) => {
    const [order] = await tx.query("select * from orders where id = $1 for update", [id]);
    if (!order || order.status !== "open") throw new Error("not_open");
    await tx.query("update orders set status = 'cancelled' where id = $1", [id]);
  });
}

module.exports = { cancelOrder };
