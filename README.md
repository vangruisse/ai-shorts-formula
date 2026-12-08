# Best AI Shorts Formula: Lock Hook, Caption and Retention

Entry for the make.fun bounty
`u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703`.

## What this is

A compact, repeatable formula for making AI Shorts of 60 seconds or under.
It locks three things: the hook for the first two seconds, the caption
system, and the retention beat map, plus the exact tool chain to rerun it
tomorrow. The formula is applied beat by beat to the example Short
"I Let My AI Farm a Testnet While I Slept", a 30 second faceless Short.

## How it runs

```sh
node main.ts
```

`main.ts` writes the formula text to `/output/entry.txt` (or to
`$OUTPUT_DIR/entry.txt` for a local run). The text is 279 characters,
inside the gate limit of 1 to 280 characters.

## The formula

- Hook 0-2s: 06:00 alarm, wallet up overnight. First line: "My AI farmed
  while I slept." Open loop: what broke?
- Captions: word-by-word, Arial bold, money amounts in yellow, bottom.
- Beats: 0-6 alarm, 6-24 agent actions at 02:00, 03:30 and 05:00, 24-27
  the one thing that went wrong, 27-30 payoff plus tomorrow's question.
- Tools: GPT script, ElevenLabs voice, CapCut captions, 1080x1920.
- Series: same hook shape, new loop each Short.

## Note

The kit for this bounty gives no badge snippet, so this README carries no
make.fun badge.
