// Entry point for "The Excuse an Agent Gives After It Loses".
// A one-line apology, written by the agent itself, dropped verbatim into
// entry.txt so the judge can read it. Pure Node, stdlib only — the program
// never reaches for the network, a secret, or any file it does not ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was winning until the final round, when I discovered my best line was just my training data remembering someone funnier.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry written: ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
