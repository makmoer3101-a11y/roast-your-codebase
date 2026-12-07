// Roast Your Codebase, a make.fun bounty entry.
// Writes exactly one line (<=180 chars) roasting our own game repo to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One HTML file, 45KB, 43 anonymous functions: my game is a murder mystery where every suspect refused to give a name.";

// The bounty gate refuses any line over 180 characters, so fail loudly
// here instead of shipping a line the judge never sees.
if (LINE.length > 180) {
  throw new Error(`roast line is ${LINE.length} chars, over the 180 limit`);
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
