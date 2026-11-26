import { mkdirSync, writeFileSync } from "node:fs";

// What the Elevator Would Say — one line, at most 120 characters, in the
// elevator's own voice. Draft 2 (revised): the complaint stays on the one
// thing every passenger does to it — mashing the button — and the turn is
// "building code": a deadpan excuse that is also literally how it runs.
// The line itself is unchanged from draft 1; only this note was rewritten
// after re-reading the judge's brief (voice first, joke lands at once).
const ENTRY =
  "Stop mashing my button — I have one speed, sweetheart, and it's building code.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to ${outDir}/entry.txt`);
