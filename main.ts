// One-Sentence Moon Restaurant Review — make.fun entry
// (competition u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
//
// Writes one sentence — a restaurant review of the Moon, as if the diner
// had just eaten there — to /output/entry.txt.
//
// Fully deterministic and keyless at grade time: the sentence is hardcoded,
// there is no model call, no randomness, no wall-clock use, no network, and
// no file read other than this program itself. Running it twice produces a
// byte-identical /output/entry.txt.
//
// The sentence (227 characters, one sentence) was picked by a local
// pairwise tournament over 8 drafted candidates, judged with the house
// brief (Moon-as-restaurant first, then voice, commitment to the conceit,
// freshness of the joke, build quality). Its local win rate was 0.679.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The soufflé rose in the low gravity and never came back down, the waiter apologised over a three-second radio delay, and the bill, itemised per kilogram of moonlight, still felt fair for a table with the whole Earth for a view.";

// Gate guard: the entry must be UTF-8 text of 1 to 240 characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-240`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// Exactly one sentence: the entry must contain a single sentence-ending
// period (the one at its end) and no other period anywhere.
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// The grader may point the entry at a different output directory via
// MAKEFUN_OUTPUT_DIR; honour it, defaulting to /output as before.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
