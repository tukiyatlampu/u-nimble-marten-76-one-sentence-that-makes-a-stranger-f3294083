// One sentence that makes a stranger smile.
// Node.js stdlib only. Prints the entry exactly, with no trailing newline.
//
// Craft notes: one concrete scene (a dropped birthday cake), a named
// person (Rosa), a counted stake (she pays the $18 herself), and a second
// beat that recontextualizes the accident — the cake becomes the culprit
// and the boy becomes her fellow conspirator instead of the one at fault.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "At Rosa's bakery a boy dropped his mother's birthday cake and started to cry, so Rosa paid the $18 herself, boxed a fresh one, tied the string twice, and pressed the knot into his fist, whispering that cakes cannot be trusted because they all look innocent in the window.";

// Guard the brief's contract before printing: one line, 1-280 characters,
// and no links.
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (/https?:\/\/|www\./i.test(entry)) {
  throw new Error("entry must not contain links");
}
const charCount: number = [...entry].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry must be 1-280 characters, got ${charCount}`);
}

// If the grader provides an output directory, also drop entry.txt there
// byte-identical (no trailing newline) and world-readable (mode 644),
// since graders may read outputs as a different user.
const outputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  const outputPath: string = join(outputDir, "entry.txt");
  writeFileSync(outputPath, entry, "utf8");
  chmodSync(outputPath, 0o644);
}

process.stdout.write(entry);
