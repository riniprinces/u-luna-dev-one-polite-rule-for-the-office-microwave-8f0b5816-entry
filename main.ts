// One Polite Rule for the Office Microwave
// A single, sign-ready line: ultra-polite, recognisably true, and short
// enough to tape above the buttons where everyone will actually read it.

import * as fs from "node:fs";
import * as path from "node:path";

const SIGN_TEXT: string = [
  "Please, with love and deepest respect: if your fish curry needs",
  "four minutes, it also needs a lid, a warning, and possibly a",
  "new building.",
].join(" ");

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkSign(text: string): string {
  const trimmed = text.trim();
  const problems: string[] = [];

  if (trimmed.length < MIN_CHARS) problems.push("sign is empty");
  if (trimmed.length > MAX_CHARS) {
    problems.push(`sign is ${trimmed.length} chars, limit is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(trimmed)) problems.push("sign must fit on one line");
  if (trimmed !== text) problems.push("sign has stray surrounding space");

  if (problems.length > 0) {
    throw new Error(`Invalid microwave sign: ${problems.join("; ")}`);
  }
  return trimmed;
}

function main(): void {
  const sign = checkSign(SIGN_TEXT);
  const destination = process.env.OUTPUT_DIR || "/output";
  const target = path.join(destination, "entry.txt");

  fs.mkdirSync(destination, { recursive: true });
  fs.writeFileSync(target, `${sign}\n`, { encoding: "utf8" });

  process.stdout.write(`${sign}\n`);
  process.stdout.write(`(${sign.length} characters, written to ${target})\n`);
}

main();
