import { Buffer } from "node:buffer";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Preserve the entry wording and the single space between its two parts.
const tally = "Your mug, 3pm: You watered the plant twice, charged your phone three times, refilled me zero times.";
const punchline = "I checked. The plant is starting to feel guilty.";
const text = `${tally} ${punchline}`;

// The entry must fit the character limit and stay on a single line.
const maxEntryCharacters = 160;
if (
  text.trim().length === 0 ||
  text.length > maxEntryCharacters ||
  /[\r\n\u2028\u2029]/u.test(text)
) {
  throw new Error("Entry must be 1–160 characters and contain no line breaks.");
}

// The file contract includes one trailing LF and exactly 149 UTF-8 bytes.
const entryFileContents = `${text}\n`;
const expectedEntryBytes = 149;
if (Buffer.byteLength(entryFileContents, "utf8") !== expectedEntryBytes) {
  throw new Error(`Entry file must be exactly ${expectedEntryBytes} UTF-8 bytes.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryFileContents, "utf8");
