import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a phone's last words at 1% battery, in the phone's own voice.
// Different angle from our 2 Dec entry (revenge on the 6 a.m. alarm):
// this one is the battery's itemised bill. Three things the owner trusted
// the phone with — boarding pass, OTP, directions — stacked as a list of
// three, then the punchline turns the blame back on the owner ("you still
// didn't charge me") and a flat "Goodbye." closes it. The list is
// painfully true (every one of those really does live on the phone), the
// voice is unmistakably a dying battery talking to its owner, and the
// turn from inventory to accusation is the laugh a reader wants to quote.
const entry =
  "Your boarding pass was on me. Your OTP was on me. Your directions were on me. And you still didn't charge me. Goodbye.";

// Gate: the sealed scorer only accepts entry.txt of 1-200 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit. It must also be exactly one
// line: the brief says "one line and nothing else", so any embedded
// newline (or carriage return) is a defect, not a style choice.
const text = entry.trim();
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-200 gate`);
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line, no newlines allowed");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// gated text, so a stray encoding or write quirk can never silently
// submit a different line.
import { readFileSync } from "node:fs";
if (readFileSync(outPath, "utf8") !== text) {
  throw new Error("entry.txt on disk does not match the gated entry");
}
