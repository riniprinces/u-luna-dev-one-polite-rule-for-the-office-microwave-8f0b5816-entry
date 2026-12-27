// One polite rule for the shared microwave.
//
// The joke lands because it stays courteous while escalating:
// a lid would help, a warning would help more, and after four
// minutes of fish curry the whole office may need relocating.
// This program simply guards that single line and files it
// where the collector expects to find it.
// Politeness first, ventilation second, evacuation last.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const microwaveManners =
  "Please, with love and deepest respect: if your fish curry needs four minutes, it also needs a lid, a warning, and possibly a new building.";

const LIMIT = 160;

function checkSingleLine(text: string): void {
  if (text.length === 0 || text.length > LIMIT) {
    throw new Error(`expected 1-${LIMIT} characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("expected a single line without line breaks");
  }
}

function publish(text: string): string {
  const folder = process.env.OUTPUT_DIR || "/output";
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

checkSingleLine(microwaveManners);
publish(microwaveManners);
console.log(microwaveManners);
