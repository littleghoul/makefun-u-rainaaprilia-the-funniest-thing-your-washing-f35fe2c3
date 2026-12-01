import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error("Set MAKEFUN_OUTPUT_DIR to the output directory.");

const entry = "I've paused the spin cycle. Duvet cover, release one pillowcase as a sign of good faith.";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
