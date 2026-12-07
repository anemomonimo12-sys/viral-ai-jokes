import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The single funniest original one-line joke an AI can tell.
// Setup: the Turing test is the classic bar for "AI acts human".
// Punchline: the most recognizably human thing an AI can do is
// confidently give a wrong answer, then blame the person who asked.
const JOKE =
  "My AI finally passed the Turing test — it now confidently gives wrong answers and blames my prompt.";

const OUT = "/output/entry.txt";

// Gate (see RULES.txt): /output/entry.txt must be UTF-8 text of a single
// line, 1-280 characters, not only white space, with no control characters.
// The helpers below enforce that gate before anything is written.
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function hasControlChar(text: string): boolean {
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code === 0x7f) return true;
  }
  return false;
}

function validateEntry(joke: string): void {
  if (joke.trim().length === 0) {
    throw new Error("joke is blank");
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (joke.length < MIN_LENGTH || joke.length > MAX_LENGTH) {
    throw new Error(
      `joke must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${joke.length}`,
    );
  }
  if (hasControlChar(joke)) {
    throw new Error("joke contains a control character");
  }
}

validateEntry(JOKE);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JOKE, "utf8");

// Read-back verification: re-read what was written and confirm it is
// byte-for-byte the validated joke, so a partial or altered write fails
// loudly instead of shipping a different entry.
const written = readFileSync(OUT, "utf8");
if (written !== JOKE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from joke");
}
validateEntry(written);
console.log(`Wrote ${JOKE.length} characters to ${OUT}`);
console.log("Read-back verified: entry.txt matches the joke exactly.");
