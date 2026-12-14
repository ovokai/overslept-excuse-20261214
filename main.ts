// The Funniest Excuse You Overslept With (make.fun)
// Writes one funny oversleeping excuse (<=120 chars) to entry.txt
// in MAKEFUN_OUTPUT_DIR, or a local output/ fallback.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revised for a sharper turn: the alarms do not just strike,
// they have a specific, petty demand that makes the excuse land.
const line =
  "My five alarms unionized overnight, demanded weekends off, and went on strike at 7 a.m.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(`line length ${text.length} outside 1-120`);
  }
  if (!/\S/.test(text)) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\r\n]/.test(text) || text.trim() !== text) {
    throw new Error("line must be a single trimmed line");
  }
}

validate(line);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${line.length} chars to ${outFile}`);
