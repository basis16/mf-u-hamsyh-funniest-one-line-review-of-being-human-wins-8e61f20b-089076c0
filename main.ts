// Writes a one-line product review of being human to entry.txt.
// Deterministic, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke in one breath: praise the world, pan the controls, and land
// the punch on sleep as a charger that never quite finishes the job.
const review =
  "Beautiful world, awful controls: brain buffers mid-sentence, knees applaud stairs, and sleep is a charger stuck at 12%, ★★☆☆☆.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
