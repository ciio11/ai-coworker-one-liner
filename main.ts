// AI coworker one-liner entry.
// Writes the single judged line to /output/entry.txt as UTF-8.
// MAKEFUN_OUTPUT_DIR overrides /output for local runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I delegated the report to my AI coworker; it delegated it back, " +
  "cc'd my boss, and called it alignment.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`line must be 1-120 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() === "") {
  throw new Error("line must be one non-empty line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} characters to entry.txt`);
console.log(LINE);
