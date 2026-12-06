// Viral AI One-Line Jokes — entry 2.
//
// Writes one original one-line AI joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// and nothing else. The file holds exactly one line: no trailing newline,
// no extra files, no fallback directory.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked the AI to read the room, so it scanned 4,000 faces, detected zero emotions, and concluded the room needed better lighting.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // The gate wants a single line of 1-280 characters: check before writing.
  if (JOKE.includes("\n") || JOKE.length < 1 || JOKE.length > 280) {
    throw new Error("joke must be a single line of 1-280 characters");
  }

  mkdirSync(outDir, { recursive: true });

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, JOKE, "utf8");

  try {
    chmodSync(entryPath, 0o644);
  } catch {
    // The file is already written; a chmod failure must not fail the run.
  }
}

main();
