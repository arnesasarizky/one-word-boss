// One Word for the Boss — u-swift-badger-44-one-word-for-the-boss-6b48c735
// Writes exactly one word describing the boss to /output/entry.txt.
// The word: like an ad you cannot skip — the boss talks and there is
// no button. One word, 11 characters, well inside the 1-30 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const BOSS_WORD = "unskippable";
const ENTRY: string = BOSS_WORD;

// Gate check: exactly one word of 1-30 characters, no whitespace at all,
// so refuse to write anything invalid rather than risk a failed entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 30 ||
  /\s/.test(ENTRY) ||
  ENTRY.trim() !== ENTRY
) {
  throw new Error(`entry is not a single word of 1-30 chars: ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
