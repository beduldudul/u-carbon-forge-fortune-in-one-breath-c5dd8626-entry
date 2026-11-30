// Fortune in One Breath — writes one fortune-cookie line to /output/entry.txt.
// Gate: UTF-8 text, 1-80 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const fortune =
  "When everything refreshes, be the thing in your life that stays.";

const line = fortune.trim();
if (line.length < 1 || line.length > 80) {
  throw new Error(`fortune must be 1-80 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote /output/entry.txt: ${line.length} chars`);
