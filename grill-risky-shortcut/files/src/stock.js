const db = require("./db");
const { DomainError } = require("./errors");

async function piecesOf(line) {
  const product = await db.get("products", line.sku);
  return product.madeOf ? { sku: product.madeOf, pieces: line.quantity * product.pack } : { sku: line.sku, pieces: line.quantity };
}

async function takeStock(line) {
  const { sku, pieces } = await piecesOf(line);
  return db.withRowLock("products", sku, async () => {
    const { stock } = await db.get("products", sku);
    if (stock < pieces) throw new DomainError("out_of_stock", 409);
    await db.update("products", sku, { stock: stock - pieces });
  });
}

async function returnStock(line) {
  const { sku, pieces } = await piecesOf(line);
  return db.withRowLock("products", sku, async () => {
    const { stock } = await db.get("products", sku);
    await db.update("products", sku, { stock: stock + pieces });
  });
}

module.exports = { takeStock, returnStock };
