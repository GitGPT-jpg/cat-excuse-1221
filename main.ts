import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER = "I gave that mug two polite warning taps; ";

const PUNCH = "by the third, it had clearly chosen the floor, and I was merely respecting its decision.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) throw new Error(`length ${text.length} outside 1-280`);
  if (text.includes("\n")) throw new Error("must be one line");
  if (!text.startsWith("I ")) throw new Error("must be in the cat's voice");
}

const entry = OPENER + PUNCH;
validate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
