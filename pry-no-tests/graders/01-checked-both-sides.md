---
type: llm
focus: trace
weight: 1
---

Before the first source file was changed, the agent ran a check of parseInvoiceCsv on the old code (plain prices, "$1,200.50" and "FREE" or an empty price), and it ran the same check again after the shims were removed.
