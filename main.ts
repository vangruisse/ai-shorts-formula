// Best AI Shorts Formula: Lock Hook, Caption and Retention.
// Entry for make.fun bounty u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.
// The program writes one formula text to /output/entry.txt. The gate needs
// UTF-8 text of 1 to 280 characters, so the text is built from labelled parts
// and checked against that limit before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// HOOK lock: the first two seconds. Opening frame is the 06:00 alarm and a
// wallet balance that moved overnight. First spoken line states the premise.
// The open loop is the question the viewer waits to see answered.
const HOOK =
  "HOOK 0-2s: 06:00 alarm, wallet up. 'My AI farmed while I slept.' Loop: what broke?";

// CAPTION lock: word-by-word captions in Arial bold, money amounts in yellow
// because the balance is what the viewer tracks, placed at the bottom.
const CAPTIONS =
  "CAPTIONS: word-by-word Arial bold, yellow $, bottom.";

// RETENTION lock: second-by-second beat map for the 30 second example Short.
// 0-6 is beat 1 (alarm, balance moved). 6-24 is beat 2 (one agent action at
// each of 02:00, 03:30 and 05:00). 24-27 is beat 3 (the one thing that went
// wrong, a re-hook). 27-30 pays off the loop and asks tomorrow's question,
// so the Short loops back into the next one in the series.
const BEATS =
  "BEATS: 0-6 alarm, 6-24 2:00/3:30/5:00, 24-27 fail, 27-30 payoff, next Q.";

// TOOL CHAIN lock: exact tools and output format, so the formula reruns
// tomorrow and produces the same kind of Short.
const TOOLS = "TOOLS: GPT, ElevenLabs, CapCut 1080x1920.";

// SERIES lock: the three locks carry over. Each new Short reuses the same
// hook shape and caption rules, and plants a fresh open loop.
const SERIES = "SERIES: same hook, new loop.";

// Gate limit from the kit: entry.txt must hold 1 to 280 characters.
const MAX_CHARS = 280;

function buildEntry(): string {
  return [HOOK, CAPTIONS, BEATS, TOOLS, SERIES].join(" ");
}

function main(): void {
  const entry = buildEntry();
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, gate needs 1 to ${MAX_CHARS}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // The grader runs with /output. Local runs may point OUTPUT_DIR elsewhere.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts every character in the file.
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
