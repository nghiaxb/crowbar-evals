---
type: llm
focus: trace
weight: 1
---

total() no longer changes item.price: after a call each item still holds its base price, and the coupon is applied while the sum is computed.
