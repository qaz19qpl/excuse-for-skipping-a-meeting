// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
//
// Writes a single razor-sharp excuse (<= 200 characters) for skipping a
// pointless work meeting to /output/entry.txt.
//
// The line: an employee cannot attend the meeting about reducing meetings
// because that very meeting has already run twenty minutes over. The joke
// lands on the irony — the meeting meant to kill meetings is itself the
// reason you miss a meeting — which is instantly true to office life, needs
// no explaining, and uses no stock excuse (no wifi, no cat, no dentist).
//
// Candidates considered (all <= 200 chars, judged on the brief's order:
// on-topic, sharp surprising turn, true to office life, tight, fresh):
//   A (chosen, 97 chars): "Sorry, I can't attend the meeting about reducing
//      meetings — it's already run twenty minutes over." The irony is the
//      whole joke and it lands in the first clause; nothing needs explaining.
//   B (112 chars): "I'm skipping this one — I've read the agenda, and my
//      absence is the most productive thing I'll contribute today." Sharp,
//      but a quip about the speaker rather than a twist in the situation.
//   C (101 chars): "Can't make the sync — I'm trapped in a meeting about
//      cutting down on meetings, and it's running long." Same idea as A but
//      looser wording ("trapped", "running long") and a weaker close.
// A wins: tightest wording, the turn arrives earliest, and the excuse is
// self-proving — the meeting it describes is the meeting you are missing.
//
// Deterministic: no network, no clock, no randomness, no environment reads.
// Node 22 standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, I can't attend the meeting about reducing meetings — it's already run twenty minutes over.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// Guard the gate: 1-200 characters, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 200 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse must be 1-200 characters, got ${EXCUSE.length}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, EXCUSE, "utf8");
console.log(`wrote ${OUT_PATH} (${EXCUSE.length} chars)`);
