import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the tally and punchline separate without altering their spacing.
const tally = "Your mug, 3pm: You watered the plant twice, charged your phone three times, refilled me zero times.";
const punchline = "I checked. The plant is starting to feel guilty.";
const text = `${tally} ${punchline}`;

if (text.trim().length === 0 || text.length > 160 || /[\r\n]/u.test(text)) {
  throw new Error("Entry must be 1–160 characters and contain no line breaks.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
