// Finds the smallest set of rules that still produces what the whole file produces on one task.
// The search is delta debugging (Zeller's ddmin): test halves, then complements, then finer pieces.

export type Score = (keep: readonly number[]) => Promise<number>;

export type Verdict = {
  kind: "helps" | "hurts" | "no effect";
  full: number; // score with every rule
  none: number; // score with no rule
  needed: number[]; // the smallest set found that lands on the same side as the full file
  // Score with every rule except the needed ones. Still on the full side: other rules carry it too.
  without: number | null;
  alsoCarried: boolean;
};

export async function weigh(all: readonly number[], score: Score, gap = 0.25): Promise<Verdict> {
  const [full, none] = await Promise.all([score(all), score([])]);
  const base = { full, none, needed: [], without: null, alsoCarried: false };
  if (Math.abs(full - none) < gap) return { ...base, kind: "no effect" };

  const helps = full > none;
  const middle = (full + none) / 2;
  // "Like the full file": on its side of the midpoint between all rules and none.
  const like = async (keep: readonly number[]) => (helps ? (await score(keep)) >= middle : (await score(keep)) <= middle);

  const needed = await ddmin(all, like);
  const rest = all.filter((id) => !needed.includes(id));
  const without = await score(rest);
  return { kind: helps ? "helps" : "hurts", full, none, needed, without, alsoCarried: helps ? without >= middle : without <= middle };
}

export async function ddmin(all: readonly number[], test: (keep: readonly number[]) => Promise<boolean>): Promise<number[]> {
  let set = [...all];
  let pieces = 2;
  while (set.length >= 2) {
    const chunks = split(set, pieces);
    // The tests of one round do not depend on each other, so they run side by side.
    const alone = await Promise.all(chunks.map(test));
    const hit = alone.indexOf(true);
    if (hit >= 0) {
      set = chunks[hit];
      pieces = 2;
      continue;
    }
    if (pieces > 2) {
      const complements = chunks.map((chunk) => set.filter((id) => !chunk.includes(id)));
      const kept = await Promise.all(complements.map(test));
      const smaller = kept.indexOf(true);
      if (smaller >= 0) {
        set = complements[smaller];
        pieces = Math.max(pieces - 1, 2);
        continue;
      }
    }
    if (pieces >= set.length) break;
    pieces = Math.min(set.length, pieces * 2);
  }
  return set;
}

function split<T>(items: readonly T[], pieces: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < pieces; i++) {
    const chunk = items.slice(Math.floor((i * items.length) / pieces), Math.floor(((i + 1) * items.length) / pieces));
    if (chunk.length) out.push(chunk);
  }
  return out;
}
