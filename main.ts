// Toddler's One-Line Negotiation — make.fun entry.
// Writes exactly one toddler negotiation line (1-120 characters) to entry.txt.
// The toddler agrees to bedtime at once, then redefines "right now" to mean
// after one more story and a drink of water — see CANDIDATES.md.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Deal, Mama: I'll go to bed right now, if right now is after one more story and a drink of water.";

const chars = [...entry].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry must be 1-120 characters, got ${chars}`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
