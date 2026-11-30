// make.fun bounty entry: "Defend Your Weirdest Food Combo in One Line"
//
// This program writes the contest submission — a single line, under 200
// characters, defending pickles in a milkshake — to /output/entry.txt.
// It performs no network access, reads no environment variables, and
// reads no files outside the repository.
//
// Run with: node main.ts   (Node 22+ strips types natively)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry itself: one line, argued on flavor logic, with a punchline.
const ENTRY_LINE: string =
  "Pickles in the milkshake: salt is the spine sugar leans on, and your favorite salted caramel already knew it—you don't hate the combo, you just gentrified it.";

// Hard rules from the bounty brief.
const MAX_CHARS: number = 200; // "under 200 characters" — strict upper bound
const OUTPUT_PATH: string = "/output/entry.txt";

// Validate before writing: single line, under 200 characters.
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (ENTRY_LINE.length >= MAX_CHARS) {
  throw new Error(
    `Entry is ${ENTRY_LINE.length} chars; must be under ${MAX_CHARS}.`,
  );
}

// Write the product the task asks for. Only writing ever happens here;
// the output directory is created if missing.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE + "\n", "utf8");

console.log(`Wrote ${ENTRY_LINE.length} chars (limit: ${MAX_CHARS}) to ${OUTPUT_PATH}`);
console.log(ENTRY_LINE);
