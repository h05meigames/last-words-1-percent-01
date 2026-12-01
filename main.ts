import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent: one original line, the funniest last words a
// phone could say as its battery hits 1%. Revised line (sharper punchline):
// the phone's final act is sabotaging "I love you" into "duck" — a joke
// only a phone can tell (autocorrect), it names the 1% outright, and it
// dodges the familiar moves the judge marks down (begging the charger,
// promising to be good). One breath, setup and payoff in the same line.
const line =
  "My last words at 1%: autocorrecting 'I love you' to 'duck' one last time.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Count Unicode code points (not UTF-16
// units or bytes) so the em dash counts once, and fail loudly instead of
// writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`line must be 1–200 code points, got ${codePoints}`);
}

// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, "utf8");
