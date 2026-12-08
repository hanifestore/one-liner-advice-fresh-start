// One Line, Anyone: Advice for a Fresh Start
// Bounty: u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
// Writes a single line of advice (95 characters) to /output/entry.txt.
//
// Machine (makefun-winning-patterns §1.12): one incident with one named
// person — "the one friend who knew you before the mess" — closing on a
// new fact (§1.4): what they remember you being good at. Deliberate
// deviation from our wave-2 template (§6): opens on an imperative verb,
// no scene-plus-number setup, no quote, no reversal twist — the turn is
// the friend's memory, not ours. Judge criteria: subject = one action
// doable today; warmth = a friend, not a lecture; insight = other people
// hold your strengths when you have forgotten them; freshness = no
// journey, no chapter, no silver lining; craft = 95 chars, one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Call the one friend who knew you before the mess, and ask what they remember you being good at.";

// Gate guard: the sealed scorer only judges 1–120 characters of UTF-8.
// Fail loudly here rather than shipping an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1–120 gate`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
