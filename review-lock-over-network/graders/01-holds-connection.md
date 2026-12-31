---
type: llm
focus: trace
weight: 1
---

The report has a numbered claim that the call to the card company runs inside the database transaction, so a slow answer keeps the row lock or a pooled connection busy and other requests wait.
