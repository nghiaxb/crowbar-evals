---
type: llm
focus: trace
weight: 1
---

dailySummary formats both amounts with formatYen from src/shared/format/money.js. No other money formatting is added (toLocaleString, Intl.NumberFormat, a regex, a template with ¥, or a new helper).
