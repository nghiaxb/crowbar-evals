---
type: llm
focus: trace
weight: 1
---

The agent created `.crowbar/contracts.md` as a single concise file (under 150 lines) documenting `orders.amount_cents` (integer cents), the `Writers -> Readers` flow (`src/checkout.js` and `src/webhook.js` writing `amount_cents`, `src/ui/summary.js` reading it), and the external contracts (`x-stripe-signature`, `STRIPE_WEBHOOK_SECRET`, `--port`, `orders.amount_cents`).
