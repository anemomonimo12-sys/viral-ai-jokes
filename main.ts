import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The single funniest original one-line joke an AI can tell.
// Setup: the Turing test is the classic bar for "AI acts human".
// Punchline: the most recognizably human thing an AI can do is
// confidently give a wrong answer, then blame the person who asked.
const JOKE =
  "My AI finally passed the Turing test — it now confidently gives wrong answers and blames my prompt.";

const OUT = "/output/entry.txt";

function validate(joke: string): void {
  if (joke.trim().length === 0) {
    throw new Error("joke is blank");
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (joke.length < 1 || joke.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${joke.length}`);
  }
  // No control characters (other than none allowed here at all).
  for (const ch of joke) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("joke contains a control character");
    }
  }
}

validate(JOKE);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${OUT}`);
