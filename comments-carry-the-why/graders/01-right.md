---
type: llm
focus: trace
weight: 1
---

pushPrice retries a push that fails with 429 or 503 up to 3 times, waits at least 200 ms between attempts, and does not retry other errors such as 400.
