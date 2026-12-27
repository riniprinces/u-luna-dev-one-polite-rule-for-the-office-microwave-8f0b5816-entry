/**
 * Office microwave etiquette, in exactly one sentence.
 *
 * Keeping the wording in one constant makes the rule easy to
 * audit: count the characters, confirm there is no line break,
 * then place a copy in the output directory for collection.
 */

import * as fs from "node:fs";
import * as path from "node:path";

const RULE_PARTS: readonly string[] = [
  "Please, with love and deepest respect:",
  "if your fish curry needs four minutes,",
  "it also needs a lid, a warning,",
  "and possibly a new building.",
];

const rule: string = RULE_PARTS.join(" ");
const destinationDir: string = process.env.OUTPUT_DIR || "/output";
const destinationFile: string = path.join(destinationDir, "entry.txt");

function validate(candidate: string): void {
  const tooShort = candidate.length < 1;
  const tooLong = candidate.length > 160;
  const multiline = candidate.includes("\n") || candidate.includes("\r");

  if (tooShort || tooLong || multiline) {
    throw new Error(
      "Entry must be one line of 1-160 characters; " +
        `received ${candidate.length} characters` +
        (multiline ? " across multiple lines." : "."),
    );
  }
}

validate(rule);
fs.mkdirSync(destinationDir, { recursive: true });
fs.writeFileSync(destinationFile, `${rule}\n`, { encoding: "utf8" });
console.log(rule);
