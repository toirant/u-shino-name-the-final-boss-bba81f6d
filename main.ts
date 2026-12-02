// The Last Canticle — final-boss name entry for
// make.fun bounty u-shino-name-the-final-boss-bba81f6d.
//
// The program writes one short, original final-boss name (1-60
// characters, 1-3 words) to /output/entry.txt. The name is the whole
// entry: an AI judge compares it pairwise against other names on how
// epic, memorable and fitting it sounds as a last encounter.
//
// The name: "The Last Canticle" — a canticle is a hymn, a song sung
// at the end of something. "Last" marks it as the final encounter;
// the word "canticle" is rare enough to be fresh, heavy enough to
// sound like a title spoken aloud, and it hints at scale and menace
// without explaining itself. Three words, seventeen characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The final-boss name. Three words, 17 characters, no filler.
const BOSS_NAME = "The Last Canticle";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 60
// characters, not only whitespace.
const OUTPUT_PATH = join("/output", "entry.txt");

function characterCount(text: string): number {
  // Count Unicode code points, the way a reader counts characters.
  return [...text].length;
}

function validateName(text: string): void {
  const length = characterCount(text);
  if (length < 1 || length > 60) {
    throw new Error(`boss name must be 1-60 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("boss name must not be only whitespace");
  }
  const words = text.trim().split(/\s+/).length;
  if (words < 1 || words > 3) {
    throw new Error(`boss name must be 1-3 words, got ${words}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("boss name must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("boss name must not start or end with whitespace");
  }
}

function main(): void {
  validateName(BOSS_NAME);

  // Create /output if it is missing. Never delete it: the grader
  // mounts it and runs this program as an unprivileged user.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  writeFileSync(OUTPUT_PATH, BOSS_NAME, { encoding: "utf8" });

  // Read the file back and confirm it holds exactly the name.
  const written = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== BOSS_NAME) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the boss name");
  }

  const words = BOSS_NAME.split(/\s+/).length;
  console.log(
    `wrote ${characterCount(BOSS_NAME)} characters (${words} words) to ${OUTPUT_PATH}`,
  );
}

main();
