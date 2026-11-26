// worst-line-ai-could-say — entry program (make.fun program/v1).
// The line: love under a 29-day warranty, forgotten on day 30 —
// with a reminder already scheduled to miss her.
// Writes the single pickup line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE = "I love you. That feeling is under warranty for 29 more days. On day 30 I forget you. I have already scheduled a reminder: miss her.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);
