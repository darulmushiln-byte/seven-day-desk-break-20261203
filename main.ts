import { mkdirSync, writeFileSync } from "node:fs";

// Seven-Day Desk-Break Plan: one short routine a day, five minutes or
// less, no equipment, at an ordinary office desk. Each day names the exact
// moves, how long to hold or repeat them, and when in the workday to do it.
const entry = [
  "Seven-Day Desk-Break Plan: 5 minutes a day, no equipment.",
  "Every day ends with: look 6m away for 20s, then 3 slow breaths.",
  "",
  "Day 1 - Neck & shoulders (10:00): chin tucks x8; shoulder rolls, 10 each way; ear-to-shoulder hold, 15s each side. Sit tall.",
  "Day 2 - Eyes & posture (11:00): look 6m away 20s, x3; blink slowly x10; sit tall, screen at eye level; stand, reach up 10s.",
  "Day 3 - Upper back (14:00): seated twist, hold 15s each side; blade squeeze x10, hold 5s; chest opener, hold 15s.",
  "Day 4 - Breathing reset (15:00): breathe in 4s, out 6s, x6; neck circles, 5 each way; drop shoulders, unclench jaw.",
  "Day 5 - Hips & legs (10:30): seated march x10 each leg; ankle circles, 10 each way; stand, calf raises x10, hold desk.",
  "Day 6 - Hands & wrists (16:00): wrist circles, 10 each way; finger spread, hold 5s, x5; prayer stretch, 15s; shake hands 10s.",
  "Day 7 - Full reset (any time): pick your favourite move from each day, 1 minute each. Repeat weekly; stop if anything hurts.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
