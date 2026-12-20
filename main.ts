// The Funniest One-Line Out-of-Office Auto-Reply, for make.fun.
// Writes the auto-reply line to entry.txt. Gate 1-200 characters
// (competition.yaml). Judge: a real one-line OOO away message, instant
// laugh, punchy, ends on its strongest beat, original.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Setup: away until Monday, 14 sticky notes left on the monitor.
// Turn: whichever note falls off first is the emergency.
// Kicker: the rest are threats.
const ENTRY =
  "Out until Monday. I left 14 sticky notes on my monitor; whichever falls off first is the emergency. The rest are threats.";

const MAX_CHARS = 200;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
