# Crowbar evals

Test cases for [Crowbar](https://github.com/nghiaxb/crowbar), kept apart so that installing the plugin does not download them.

Clone this repo into `evals/` of a crowbar clone, where git ignores it:

```
git clone https://github.com/nghiaxb/crowbar-evals evals
```

Every command below runs from the crowbar folder, spends API credit, and weighs or tests the rules and skills as they are on disk there.

## Run the cases

```
node evals/run-evals.js [case ...] [--runs N] [--jobs N] [--model M] [--effort E]
```

It runs each case with and without the plugin through `claude -p`, has Claude grade each run against the case's graders, and prints score, cost and time per arm. The review cases run on Opus, the rest on Sonnet; `--model` overrides both. To compare with another plugin, add an arm: `--arms with,without,other=<plugin-dir>`. Set `CLAUDE_BIN` when `claude` is not on `PATH`. The baseline runs on your real machine, so it can still find Crowbar on disk.

`claude plugin eval . --scaffold --allow-tools Write Edit Bash` runs the same cases where it allows shell tools (not on Windows, which has no sandbox). Turn off overlapping rules first (your own `CLAUDE.md`, other rule plugins).

## Weigh the rules

```
node evals/weigh/cli.ts [case ...] --model claude-opus-5-6 [--runs N] [--budget USD]
```

It runs each case with every always-on rule and with none. Where the scores differ, it searches for the smallest set of rules that explains the difference. Where several rules carry the same behaviour it names one sufficient set, not the only one. "No measured effect" means none on these cases, not that a rule is useless. Needs Node 22.18 or newer; its tests: `node --test evals/weigh/weigh.test.ts`.

## A case

A folder with `prompt.md`, `case.yaml`, `graders/`, `files/` and `place-files.sh`. `prompt.md` may set `model:`.
