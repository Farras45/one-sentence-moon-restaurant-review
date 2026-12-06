// One-Sentence Moon Restaurant Review
// Writes the entry line to /output/entry.txt (UTF-8, one trailing newline).
// Note: /output is the grader's mount — never delete it, only create it
// if it is missing and write the file inside it.
import * as fs from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const LINE =
  "Dinner at the Sea of Tranquility was served in total silence, the bill came charged by the kilo, and my twenty-percent tip is still falling — book it for the view, skip it for the food.";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(OUTPUT_FILE, LINE + "\n", "utf8");
