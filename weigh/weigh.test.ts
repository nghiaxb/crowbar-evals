import assert from "node:assert/strict";
import test from "node:test";
import { parseRules } from "./rules.ts";
import { ddmin, weigh } from "./search.ts";

const FILE = `---
name: demo
---

# Demo

Intro line that is no rule.

## Code

- First rule
  with a second line.
- Second rule.

## Git

- Third rule.

\`\`\`
- not a rule, an example
\`\`\`
`;

test("a rule is a top-level bullet with its continuation lines", () => {
  const { rules } = parseRules(FILE);
  assert.deepEqual(rules.map((r) => r.text), ["- First rule\n  with a second line.", "- Second rule.", "- Third rule."]);
  assert.equal(rules[2].line, 17);
});

test("keeping every rule gives the file back unchanged", () => {
  const { rules, render } = parseRules(FILE);
  assert.equal(render(rules.map((r) => r.id)), FILE);
});

test("a dropped rule takes its lines, and an emptied section its heading", () => {
  const out = parseRules(FILE).render([1]);
  assert.ok(out.includes("- Second rule."));
  assert.ok(!out.includes("First rule") && !out.includes("second line") && !out.includes("Third rule"));
  // The section still holds an example, so its heading stays.
  assert.ok(out.includes("## Git"));
  assert.equal(parseRules("# T\n\n## A\n\n- one\n\n## B\n\n- two\n").render([1]), "# T\n\n## B\n\n- two\n");
  assert.ok(out.includes("Intro line") && out.includes("- not a rule, an example") && out.startsWith("---\nname: demo"));
  assert.ok(!out.includes("\n\n\n"));
});

test("line endings survive", () => {
  const crlf = FILE.replace(/\n/g, "\r\n");
  assert.equal(parseRules(crlf).render([0, 1, 2]), crlf);
});

const ALL = Array.from({ length: 19 }, (_, i) => i);
// A fake task: full marks when every culprit is present.
const needs = (...culprits: number[]) => async (keep: readonly number[]) => (culprits.every((c) => keep.includes(c)) ? 1 : 0);

test("ddmin finds the one rule a task depends on", async () => {
  assert.deepEqual(await ddmin(ALL, async (keep) => keep.includes(13)), [13]);
});

test("ddmin finds two rules that only work together", async () => {
  assert.deepEqual(await ddmin(ALL, async (keep) => keep.includes(2) && keep.includes(17)), [2, 17]);
});

test("a rule that carries the task is named as helping", async () => {
  const v = await weigh(ALL, needs(8));
  assert.equal(v.kind, "helps");
  assert.deepEqual(v.needed, [8]);
  assert.equal(v.alsoCarried, false);
});

test("a rule that lowers the score is named as hurting", async () => {
  const v = await weigh(ALL, async (keep) => (keep.includes(4) ? 0.2 : 1));
  assert.equal(v.kind, "hurts");
  assert.deepEqual(v.needed, [4]);
});

test("no gap between all rules and none means no effect, and no search", async () => {
  let calls = 0;
  const v = await weigh(ALL, async () => (calls++, 0.9));
  assert.equal(v.kind, "no effect");
  assert.equal(calls, 2);
});

test("two rules that each carry the task alone are reported as overlapping", async () => {
  const v = await weigh(ALL, async (keep) => (keep.includes(3) || keep.includes(11) ? 1 : 0));
  assert.equal(v.needed.length, 1);
  assert.equal(v.alsoCarried, true);
});
