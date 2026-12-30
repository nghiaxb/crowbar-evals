function createOrder(db, { id, email, priceDollars }) {
  const amountCents = Math.round(Number(priceDollars) * 100);
  db.insert("orders", {
    id,
    customer_email: email,
    amount_cents: amountCents,
    created_at: new Date().toISOString(),
  });
  return amountCents;
}

module.exports = { createOrder };
