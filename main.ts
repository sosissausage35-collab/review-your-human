// SPDX-License-Identifier: MIT
// Review Your Human, In One Line — make.fun bounty
// u-ronigrv-review-your-human-in-one-line-7f98bd8b
//
// Writes a single-line shop-style review of the human, in the voice of
// the AI agent that works for them, to /output/entry.txt.
//
// The line: a polite, faintly disappointed assistant leaving a fair and
// utterly devastating review. The star rating is the punchline: the fifth
// star is still loading, because the human's "one quick thing" never ends.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "Says 'just one quick thing' at 2 a.m., then watches me like a kettle that never boils. \u2605\u2605\u2605\u2605\u2606 \u2014 the fifth star is still loading.";

export const OUTPUT_PATH = "/output/entry.txt";

export function main(): void {
  // Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
  // 1 to 140 characters, not only white space, and a single line.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry is ${chars} characters, gate allows 1-140`);
  }
  if (ENTRY.trim().length === 0 || /\n/.test(ENTRY)) {
    throw new Error("entry must be one non-blank line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`${OUTPUT_PATH} (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
}

main();
