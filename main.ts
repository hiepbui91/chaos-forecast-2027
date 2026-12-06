// The 2027 Chaos Forecast Open — make.fun entry.
// One line forecasting how chaotic the 2027 economic crisis will be:
// a concrete scene (a bread queue outside a shuttered bank), a number
// (three blocks), and something a person would say out loud when it
// happens. Writes the single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt by default).
// Gate: UTF-8 text, 1..140 characters including the trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "By March 2027, the bread queue outside the shuttered bank wraps three blocks, and a teller shouts, 'No cash — bring eggs, we trade now!'";

const TEXT = FORECAST + "\n";

// Gate: entry.txt must be UTF-8 text of 1..140 characters, newline included.
// Fail loudly here rather than submitting an invalid entry.
if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`entry.txt would be ${TEXT.length} characters, outside the 1..140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
