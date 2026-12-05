// Viral AI One-Line Jokes — entry program.
// Writes a single original one-line joke as plain text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I trained an AI on my emails and now it ghosts people faster than I ever could.";

// The gate requires 1-280 UTF-8 characters, a single line, not only whitespace.
if (
  JOKE.length < 1 ||
  JOKE.length > 280 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error("Joke violates the one-line / 280-character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
