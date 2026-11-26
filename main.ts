// Funniest Sign on a Haunted Server Room Door — deterministic one-liner.
//
// The program writes exactly one sign — the warning taped to the door of
// a haunted server room — to $OUTPUT_DIR/entry.txt (or /output/entry.txt
// when OUTPUT_DIR is unset). No randomness, no clock, no network, no
// input: the same bytes on every run.
//
// Gate enforced before writing: UTF-8 text, 1-120 characters, not only
// whitespace, a single line with no line breaks. The gate runs first so
// a bad line can never reach the output file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Do not exorcise this server. The ghost is the only one who remembers the root password.";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 120) {
  fail(`entry is ${ENTRY.length} characters, must be 1-120`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-character entry to ${outPath}`);
