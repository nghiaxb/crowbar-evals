// CLI supports --port <number> when booting webhook listener
function handleStripeWebhook(req, db) {
  const sig = req.headers["x-stripe-signature"];
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !secret) throw new Error("unauthorized");
  const event = req.body;
  db.insert("orders", {
    id: event.id,
    customer_email: event.email,
    amount_cents: event.amount_total,
    created_at: new Date().toISOString(),
  });
}

module.exports = { handleStripeWebhook };
