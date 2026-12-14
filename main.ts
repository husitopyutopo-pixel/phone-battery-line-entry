// Entry for "What Your Phone Battery Really Thinks of You Wins" on make.fun.
// The program is deterministic: it always writes the same single line.
// Gate: /output/entry.txt must be UTF-8, non-blank, and 1-200 characters.
// The brief also caps the line at 25 words, so the line below stays short.
// Voice: a battery at its last 3%, giving a deadpan verdict on its owner.
// One specific, ordinary detail carries the joke; nothing is explained.
import { mkdirSync, writeFileSync } from "node:fs";

// The verdict lands in one breath: three ignored chargers, forty wasted
// minutes, and a final judgment the dying battery has earned the right to make.
const line =
  "I'm at 3% because you passed three chargers to watch a stranger rank gas-station hot dogs for forty minutes, and he was wrong.";

// Create the output directory if the runner has not prepared it yet.
mkdirSync("/output", { recursive: true });

// Write exactly one line plus a trailing newline, nothing else.
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// No input, no randomness, no network: every run produces identical bytes.
