// Your Job in 2027: The Sharpest Line — one line only, a prediction
// or a roast about what AI does to the kind of work I do, by 2027.
// Gate: /output/entry.txt, UTF-8 text, 1 to 140 characters, a single line.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 140;

const line =
  "By 2027 my AI coworker will do my job in four seconds, take no lunch break, and still get promoted over me for 'great culture fit'.";

if (line.length < 1 || line.length > CAP) {
  console.error(`line is ${line.length} characters, outside the 1-${CAP} cap`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${line.length} characters)`);
