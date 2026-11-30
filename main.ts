// u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
// Writes the one-line cat hotel review entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1-159 chars, written in a cat's voice
// reviewing its human like a guest reviewing a hotel.
const ENTRY = "One star: housekeeping moved my sunbeam and left a mint on the pillow I am not allowed to eat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length}-char entry to ${outPath}`);
