// Funniest "I'm Not a Robot" Proof Wins
// Entry for make.fun bounty u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
// Writes exactly one sentence (14 words, 86 characters) to entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The proof: rehearsing a phone call in the shower is a private, embodied,
// anxious human ritual — something an AI agent has no shower, no phone call
// to dread, and no body to freeze with. The turn is the freeze itself:
// all that rehearsal, and the human still freezes when someone answers.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I rehearse phone calls in the shower, then still freeze when someone actually answers.";

function entrySentence(): string {
  return SENTENCE;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entrySentence(), "utf8");
