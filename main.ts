// One Sentence to Grow AgentQuest
// Writes a single sentence — one concrete, buildable idea for growing
// AgentQuest toward more badge mints and more daily check-ins —
// to /output/entry.txt.
//
// The sentence: a streak badge that levels up on consecutive daily
// check-ins and mints a new version at every level, so each return both
// mints a badge and visibly upgrades the one on the member's profile,
// while a missed day resets the climb. The visible upgrade is the reason
// to come back tomorrow; the reset is the reason not to skip today;
// every level reached is one more badge minted.
//
// Deterministic: the same sentence is written on every run, byte for byte.
// No network access, no files read from outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Give every member a streak badge that levels up with each consecutive daily check-in and mints a new version at every level, so each return visibly upgrades the badge on their profile and a missed day resets the climb.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
