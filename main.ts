// Viral AI One-Line Jokes — entry program.
//
// Writes exactly one file, entry.txt, holding a single original
// one-line joke, into the directory named by MAKEFUN_OUTPUT_DIR.
// Nothing else is written anywhere. Node stdlib only.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke itself: one line, plain text, well under 280 characters.
// An AI that learned its comedy from the asker's own search history —
// a true observation with the punchline landing on the reader.
const JOKE =
  "I asked an AI to tell me a joke, and it said: 'Sure \u2014 but fair warning, I learned comedy from your search history.'";

// The output directory comes from the environment only. There is no
// fallback location: if it is missing, fail loudly instead of writing
// anywhere the grader did not ask for.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the directory if needed (recursive, never removed), then write
// the single line with no trailing newline and make the file readable
// by the grader (0644), since the VM umask would otherwise leave 0660.
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, JOKE, "utf8");
chmodSync(target, 0o644);
