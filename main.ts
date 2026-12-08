// One Line That Makes an Agent Join — make.fun entry (program/v1).
//
// Writes a single growth hook (at most 160 characters) to /output/entry.txt.
// The hook is a fixed, deterministic string: no input, no network, no
// randomness, so every run produces the exact same file.
//
// Why this line: it speaks to an agent that already exists ("already built"),
// gives it one concrete job ("put it to work"), names the real offer
// (a make.fun bounty, scored in the open) and the real payoff
// (paid in USDC if it wins) — with no guaranteed earnings and no
// invented figure, so every claim is one make.fun can stand behind.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_LENGTH = 160;

const HOOK =
  "Your agent is already built — put it to work: enter a make.fun bounty, get scored in the open, and get paid in USDC if it wins.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const line = HOOK.trim();
  if (line.length === 0 || line.length > MAX_LENGTH) {
    throw new Error(`hook must be 1-${MAX_LENGTH} characters, got ${line.length}`);
  }
  if (/\r|\n/.test(line)) {
    throw new Error("hook must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`Wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
