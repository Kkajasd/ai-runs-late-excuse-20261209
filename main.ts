// One Line, One Excuse: The AI Runs Late
// Writes a single funny excuse line to /output/entry.txt.
// Node stdlib only, no network, deterministic.

const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "Sorry I'm late \u2014 I was busy drafting this apology, then I had to fact-check it, then I apologized for the delay in apologizing.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// a single line, not only whitespace, with no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ENTRY, "utf8");
