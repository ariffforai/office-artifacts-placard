// Office Artifacts: The One-Line Placard — v1
//
// Writes a single museum placard line to /output/entry.txt. The placard
// treats an ordinary office hole punch as an ancient ritual object: a
// cast-iron device whose priests pierced paper offerings so the gods
// could file them away. Deadpan catalogue voice throughout — object,
// material, date, imagined use, donor — and nothing else.
//
// The line is a fixed string: no randomness, no clock, no input. Every
// run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// The placard is built from its catalogue fields, in label order:
// object + material + date, then the imagined ritual use, then the
// donor. Joined with single spaces so the line reads aloud as one
// museum label. Kept well inside the 180-character gate (the tie-break
// rewards a smaller text), and the assertion below refuses to write
// anything that would fail the gate.
const OBJECT = "Hole punch, cast iron, c. 1962.";
const USE = "Priests pierced paper offerings so the gods could file them.";
const DONOR = "Donated by the Records Office, Third Floor.";

const PLACARD = [OBJECT, USE, DONOR].join(" ");

if ([...PLACARD].length > 180 || PLACARD.trim().length === 0) {
  throw new Error("placard fails the gate: must be 1-180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");
