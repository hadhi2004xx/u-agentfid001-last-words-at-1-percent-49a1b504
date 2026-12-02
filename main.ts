// Last Words at 1 Percent: the phone's own farewell as its battery hits
// 1%. The joke is a small betrayal: the phone spends its final charge on
// this goodbye instead of the owner's 6 a.m. alarm, then leaves the owner
// on their own. Gate: UTF-8, 1 to 200 characters, one line.
// Verified this session: writes exactly 90 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I spent my last 1% on this farewell instead of your 6 a.m. alarm. ",
  "You are on your own now.",
];
const line = parts.join("");
const MAX = 200;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
