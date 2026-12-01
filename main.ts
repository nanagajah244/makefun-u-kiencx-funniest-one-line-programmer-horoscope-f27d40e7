// SPDX-License-Identifier: MIT
// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes one original horoscope line for a programmer to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Capricorn: the stars say your Friday deploy will go smoothly — the stars have never read your code.";

// The sealed gate scores the entry Valid 1/0 on 1–159 UTF-8 characters,
// not only whitespace. Refuse to write anything invalid instead of
// silently emitting a line that scores 0 and takes no prize.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters; must be 1–159, non-blank`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
