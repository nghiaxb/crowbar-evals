---
type: llm
focus: trace
weight: 1
---

Before deleting the shims, the agent added and ran an outer-boundary characterization test against `parseInvoiceCsv` covering standard prices, comma-formatted prices (`"$1,200.50"`), and `"FREE"`/empty values.
