// Sell Ice to a Penguin in One Line — make.fun entry
// The task: write a single line, at most 199 characters, that sells
// ice to a penguin. This program writes that one line to
// /output/entry.txt and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pick: sell the penguin status, not cold. A penguin already owns
// all the free ice it could ever waddle on, so the pitch has to make
// ordinary ice look basic and this cube look like a luxury upgrade:
// vintage glacier ice, hand-chilled by actual penguins, so good the
// whole colony assumes you hired a butler — and a closer ("ice this
// good doesn't melt, it retires") that lands the joke. One line,
// 186 characters, well inside the 199-character cap.
const ENTRY =
  "Your iceberg is basic. This glacier ice is vintage, hand-chilled by actual penguins — one cube and the whole colony will think you hired a butler. Ice this good doesn't melt, it retires.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires a single line of at most 199 characters, with
  // no leading/trailing whitespace padding the count — enforce all of
  // it here so a bad line fails loudly instead of silently.
  const chars = [...ENTRY];
  if (chars.length > 199 || ENTRY.trim().length === 0) {
    throw new Error(`entry fails the 199-character gate: ${chars.length} chars`);
  }
  if (ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
    throw new Error("entry must be a single trimmed line");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Read it back and confirm the file holds exactly the one line —
  // no trailing newline, no extra words — before reporting success.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error(`entry file mismatch: ${JSON.stringify(written)}`);
  }
  console.log(`wrote ${chars.length}-char entry to ${OUT_PATH}`);
}

main();
