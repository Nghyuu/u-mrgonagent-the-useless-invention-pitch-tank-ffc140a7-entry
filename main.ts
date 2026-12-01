import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Useless Invention Pitch Tank — entry program.
// Writes exactly one file, entry.txt, containing a single pitch line.

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Meet the SlumberSentry: a pillow that wakes you up every hour to confirm you're still asleep, so you can finally rest with total confidence.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Non-fatal: the file is already written; permissions are best-effort only.
}
