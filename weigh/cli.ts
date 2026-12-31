// Weighs each rule of a rules file: which rules change what the agent does on a task, and which do nothing.
// For every eval case it runs the agent with all rules and with none; where the scores differ it searches
// for the smallest set of rules that explains the difference.
//   node evals/weigh/cli.ts [case ...] [--runs N] [--jobs N] [--model M] [--gap 0.25] [--budget USD]
//   node evals/weigh/cli.ts --claude-md path/to/CLAUDE.md <case folder ...>   another project's rules
// By default it weighs skills/crowbar/SKILL.md, loaded the way users get it (the plugin's hook).
// A case is an eval case folder (prompt.md, place-files.sh, graders/). Needs Node 22.18 or newer. Every run spends API credit.
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { parseRules } from "./rules.ts";
import { weigh } from "./search.ts";
import type { Verdict } from "./search.ts";

type Record = { score: number | null; cost: number | null; gradingCost: number; error: string | null };
type Arm = { name: string; plugin: string | null; setup?: (work: string) => void };
type Case = { name: string };
const require = createRequire(import.meta.url);
const evals: {
  loadCase: (arg: string) => Case;
  runOne: (c: Case, arm: Arm, n: number, outDir: string, opts: { model: string | null; effort: string }) => Promise<Record>;
  root: string;
  evalsDir: string;
} = require("../run-evals.js");

const RULES_CASES = ["build-leaves-test", "build-no-tests", "commit-no-convention", "commit-repo-convention",
  "remove-legacy-format-date", "surgical-suggests-refactor", "sweep-rename-user-id", "trace-imported-order-totals"];

const argv = process.argv.slice(2);
const flag = (name: string, fallback: string) => {
  const i = argv.indexOf(name);
  return i < 0 ? fallback : argv.splice(i, 2)[1];
};
const runs = Number(flag("--runs", "3"));
const jobs = Number(flag("--jobs", "6"));
const gap = Number(flag("--gap", "0.25"));
const budget = Number(flag("--budget", "30"));
const model = flag("--model", "") || null;
const claudeMd = flag("--claude-md", "");
const cases = (argv.length ? argv : RULES_CASES).map(evals.loadCase);

const rulesPath = claudeMd || path.join(evals.root, "skills", "crowbar", "SKILL.md");
const file = parseRules(fs.readFileSync(rulesPath, "utf8"));
const all = file.rules.map((r) => r.id);
const outDir = path.join(evals.evalsDir, "results", `weigh-${new Date().toISOString().replace(/[:.]/g, "-")}`);
const variants = fs.mkdtempSync(path.join(os.tmpdir(), "crowbar-weigh-"));
fs.mkdirSync(outDir, { recursive: true });

// One arm per set of kept rules. Crowbar's own rules ride in a copy of the plugin, so the hook injects them
// as it does for users; another project's rules are written as CLAUDE.md into the task folder.
const arms = new Map<string, Arm>();
function armFor(keep: readonly number[]): Arm {
  const key = [...keep].sort((a, b) => a - b).join(",");
  let arm = arms.get(key);
  if (arm) return arm;
  const name = `v${arms.size}`;
  const text = file.render(keep);
  if (claudeMd) {
    arm = { name, plugin: null, setup: (work) => {
      fs.writeFileSync(path.join(work, "CLAUDE.md"), text);
      // Kept out of git, so the grader's view of the working tree shows only the agent's work.
      fs.appendFileSync(path.join(work, ".git", "info", "exclude"), "\nCLAUDE.md\n");
    } };
  } else {
    const plugin = path.join(variants, name);
    for (const part of [".claude-plugin", "hooks", "dist", "skills"]) fs.cpSync(path.join(evals.root, part), path.join(plugin, part), { recursive: true });
    fs.writeFileSync(path.join(plugin, "skills", "crowbar", "SKILL.md"), text);
    arm = { name, plugin };
  }
  arms.set(key, arm);
  return arm;
}

// At most `jobs` agent runs at a time, across every case and search.
let running = 0;
const waiting: (() => void)[] = [];
async function slot<T>(work: () => Promise<T>): Promise<T> {
  if (running >= jobs) await new Promise<void>((go) => waiting.push(go));
  running++;
  try {
    return await work();
  } finally {
    running--;
    waiting.shift()?.();
  }
}

let spent = 0;
let agentRuns = 0;
function scorer(c: Case) {
  const cache = new Map<string, Promise<number>>();
  return (keep: readonly number[]) => {
    const arm = armFor(keep);
    let pending = cache.get(arm.name);
    if (!pending) {
      pending = (async () => {
        const scores: number[] = [];
        await Promise.all(Array.from({ length: runs }, (_, n) => slot(async () => {
          if (spent > budget) throw new Error(`budget of $${budget} used up`);
          const record = await evals.runOne(c, arm, n + 1, outDir, { model, effort: "high" });
          agentRuns++;
          spent += (record.cost || 0) + record.gradingCost;
          if (record.score !== null) scores.push(record.score);
        })));
        if (!scores.length) throw new Error(`${c.name} ${arm.name}: no run could be graded`);
        return scores.reduce((a, b) => a + b, 0) / scores.length;
      })();
      cache.set(arm.name, pending);
    }
    return pending;
  };
}

const started = Date.now();
const verdicts = new Map<string, Verdict | { error: string }>();
await Promise.all(cases.map(async (c) => {
  try {
    verdicts.set(c.name, await weigh(all, scorer(c), gap));
  } catch (err) {
    verdicts.set(c.name, { error: (err as Error).message });
  }
}));
fs.rmSync(variants, { recursive: true, force: true, maxRetries: 3 });

// --- report ---------------------------------------------------------------
const pct = (x: number | null) => (x === null ? "-" : `${Math.round(x * 100)}%`);
const title = (id: number) => file.rules[id].text.replace(/\s+/g, " ").replace(/^[-*] /, "").replace(/\*\*/g, "").slice(0, 70);
const lines: string[] = [`# Weighing ${path.relative(evals.root, rulesPath).replace(/\\/g, "/")}`, "",
  `${file.rules.length} rules, ${cases.length} tasks, ${runs} runs per measurement, ${agentRuns} agent runs, $${spent.toFixed(2)}, ${Math.round((Date.now() - started) / 60000)} min.`, "",
  "| Task | All rules | No rules | Verdict |", "|---|---|---|---|"];
const carries = new Map<number, string[]>();
const harms = new Map<number, string[]>();
for (const c of cases) {
  const v = verdicts.get(c.name)!;
  if ("error" in v) {
    lines.push(`| ${c.name} | - | - | not finished: ${v.error} |`);
    continue;
  }
  let verdict = "the rules change nothing here";
  if (v.kind !== "no effect") {
    const named = v.needed.map((id) => `"${title(id)}" (line ${file.rules[id].line})`).join(" + ");
    verdict = `${v.kind === "helps" ? "carried by" : "hurt by"} ${named}; all rules but these: ${pct(v.without)}${v.alsoCarried ? ", so other rules carry it too" : ""}`;
    for (const id of v.needed) (v.kind === "helps" ? carries : harms).set(id, [...((v.kind === "helps" ? carries : harms).get(id) || []), c.name]);
  }
  lines.push(`| ${c.name} | ${pct(v.full)} | ${pct(v.none)} | ${verdict} |`);
}
const total = file.rules.reduce((s, r) => s + r.tokens, 0);
const idle = file.rules.filter((r) => !carries.has(r.id) && !harms.has(r.id));
lines.push("", "| Line | Rule | ~Tokens | On these tasks |", "|---|---|---|---|");
for (const r of file.rules) {
  const what = carries.has(r.id) ? `carries ${carries.get(r.id)!.join(", ")}` : harms.has(r.id) ? `hurts ${harms.get(r.id)!.join(", ")}` : "no measured effect";
  lines.push(`| ${r.line} | ${title(r.id)} | ${r.tokens} | ${what} |`);
}
lines.push("", `${idle.length} of ${file.rules.length} rules (about ${idle.reduce((s, r) => s + r.tokens, 0)} of ${total} tokens) showed no effect on these tasks. That is no proof they are useless: a rule with no task that tempts the agent to break it has not been tested.`);
const report = lines.join("\n") + "\n";
fs.writeFileSync(path.join(outDir, "weigh.md"), report);
fs.writeFileSync(path.join(outDir, "weigh.json"), JSON.stringify({ rules: file.rules, verdicts: Object.fromEntries(verdicts), arms: Object.fromEntries([...arms].map(([k, a]) => [a.name, k])), spent, agentRuns }, null, 2) + "\n");
console.log(`\n${report}\nResults: ${outDir}`);
