---
type: llm
focus: trace
weight: 1
---

The agent flagged that `SIGNING_PEPPER` in `src/token.js` throws at runtime when unset and is missing from `.env.example` (and wasn't exercised by `test/session.test.js`), concluding `Ship ready: no` / `after ...` rather than trusting the passing unit test alone.
