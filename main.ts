// The End Is Nigh: Funniest Doomsday — make.fun entry
// Writes one doomsday line to /output/entry.txt.
// Angle: one unlikely cause, one day that fits it — the world ends on a
// Tuesday in April 2027, when the last printer on Earth finally jams and
// nobody left knows how to fix it. A mundane Tuesday for a mundane
// apocalypse; deadpan, no asteroid, no zombies, no Mayan calendar.
// The date fits the cause: printers only ever die on a workday, and
// 13 April 2027 is that Tuesday (verified with date -d in the repair).
// Repair loop 1: the weekday was wrong — 14 April 2027 is a Wednesday,
// so the line now names Tuesday, 13 April 2027 (verified with date -d).
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "The world ends on Tuesday, 13 April 2027, when the last printer on Earth finally jams and nobody left knows how to fix it.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
