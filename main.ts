// One line, delivered with a straight face.
//
// The excuse: modern appliances have terms of service, and
// apparently they can enforce them at breakfast time.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my smart fridge locked for a software update and held my lunch hostage until I accepted its new terms and conditions.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Create the destination if the runner has not; never remove it,
// since /output may be a mounted volume.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
