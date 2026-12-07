// Farewell Taxi — entry program for "The Hundred-Play Pitch Jam"
// (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).
// Writes the four-line game pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt). Deterministic: the same text every run.
// Node 22+, standard library only, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Farewell Taxi",
  "You drive the last cab out of the afterlife, ferrying ghosts who don\u2019t know they\u2019re dead to the one place they still need to be.",
  "In the first thirty seconds you pick up a passenger, hear their one unfinished errand in a single sentence, and choose which of three glowing streets to take while the meter ticks down.",
  "Every fare is a new ghost with a new errand, and the city rebuilds itself from their memories \u2014 new streets, new shortcuts, new secrets \u2014 so no two shifts drive the same town; deliver each ghost before the meter runs out, or they fade and their errand is lost forever.",
].join("\n") + "\n";

// Gate: validate the entry before writing it. The pitch must be exactly
// 4 lines, at most 120 words, at most 800 characters, and non-empty
// (non-whitespace UTF-8). Throwing here fails loudly instead of writing
// a malformed entry.
const lines = PITCH.trimEnd().split("\n");
const wordCount = PITCH.trim().split(/\s+/).filter(Boolean).length;
if (lines.length !== 4) throw new Error(`pitch must be 4 lines, got ${lines.length}`);
if (PITCH.trim().length === 0) throw new Error("pitch must not be empty");
if (wordCount > 120) throw new Error(`pitch must be at most 120 words, got ${wordCount}`);
if (PITCH.length > 800) throw new Error(`pitch must be at most 800 characters, got ${PITCH.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
