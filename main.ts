import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Error Message for Real Life Wins
// (u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
// One deterministic line: a phone at 1% that picks the worst possible
// moment to update itself. No network, no clock, no randomness.

const CODE = "ERR_BATTERY_01";
const MESSAGE =
  "Phone at 1%, directions still open, and the phone has decided this is a good time to update itself.";

const LINE = `${CODE}: ${MESSAGE}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
