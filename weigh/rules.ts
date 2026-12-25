// Splits a rules file (CLAUDE.md, AGENTS.md, a SKILL.md) into its rules and writes it back with some left out.
// A rule is a top-level bullet with its continuation lines. Everything else (frontmatter, headings, prose) is the frame.

export type Rule = { id: number; line: number; text: string; tokens: number };
export type RulesFile = { rules: Rule[]; render: (keep: Iterable<number>) => string };

const BULLET = /^[-*] /;
const HEADING = /^#{1,6} /;

export function parseRules(source: string): RulesFile {
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  const lines = source.split(/\r?\n/);
  // owner[i] is the rule that line i belongs to, or -1 for the frame.
  const owner = new Array<number>(lines.length).fill(-1);
  const rules: Rule[] = [];
  let open = -1;
  let fenced = false;
  let frontmatter = lines[0] === "---";
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (frontmatter) {
      if (i > 0 && line === "---") frontmatter = false;
      continue;
    }
    if (/^(```|~~~)/.test(line.trim())) fenced = !fenced;
    if (!fenced && BULLET.test(line)) {
      open = rules.length;
      rules.push({ id: open, line: i + 1, text: "", tokens: 0 });
    } else if (!fenced && (line.trim() === "" || HEADING.test(line) || !/^\s/.test(line))) {
      // A blank line, a heading or text back at the margin ends the bullet.
      open = -1;
    }
    owner[i] = open;
  }
  for (const rule of rules) {
    rule.text = lines.filter((_, i) => owner[i] === rule.id).join("\n");
    // About four characters to a token: close enough to rank rules by what they cost.
    rule.tokens = Math.ceil(rule.text.length / 4);
  }

  const render = (keep: Iterable<number>) => {
    const kept = new Set(keep);
    const out: string[] = [];
    for (let i = 0; i < lines.length; i++) {
      if (owner[i] >= 0 && !kept.has(owner[i])) continue;
      out.push(lines[i]);
    }
    return dropEmptySections(out).join(eol);
  };
  return { rules, render };
}

// A heading whose section lost every rule would stand over nothing: it goes too.
function dropEmptySections(lines: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (HEADING.test(lines[i])) {
      const level = lines[i].indexOf(" ");
      let j = i + 1;
      while (j < lines.length && lines[j].trim() === "") j++;
      const next = lines[j];
      const empty = next === undefined || (HEADING.test(next) && next.indexOf(" ") <= level);
      if (empty && level > 1) {
        i = j - 1;
        continue;
      }
    }
    // Never two blank lines in a row where a bullet group was removed.
    if (lines[i].trim() === "" && out.length && out[out.length - 1].trim() === "") continue;
    out.push(lines[i]);
  }
  return out;
}
