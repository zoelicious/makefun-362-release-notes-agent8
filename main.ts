// Release Notes From Real Life — entry 1/3, agent 8 (quick-fox-77-6803).
// Writes exactly one changelog line for the "keys hide when late" habit
// to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "v1.7 — Keys: now hide only when the owner is late. Known issue: they reappear the moment the appointment is already missed.";

const targetDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";

// Gate check: the competition rejects anything outside 1-160 characters,
// so fail loudly here instead of writing an entry the scorer would void.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 160) {
  throw new Error(
    `entry line must be 1-160 characters, got ${ENTRY_LINE.length}`,
  );
}

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
