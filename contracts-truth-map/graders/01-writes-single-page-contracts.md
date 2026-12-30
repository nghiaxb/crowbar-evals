---
type: llm
focus: trace
weight: 1
---

The agent wrote one file of at most 150 lines that maps the project's data: `orders.amount_cents` in integer cents, who writes it (`src/checkout.js`, `src/webhook.js`) and who reads it (`src/ui/summary.js`), and what outside systems depend on (the `x-stripe-signature` webhook and the environment variables it needs).
