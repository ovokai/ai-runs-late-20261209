// One Line, One Excuse: The AI Runs Late
// A program that writes a single funny excuse from an AI assistant to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
//
// The line plays on an assistant's signature failure mode — hallucination —
// turned into a reason for being late. It is in the assistant's own voice,
// one sentence, and the joke lands on the first read: no traffic, no
// "server was down", just a model that confidently invented a day off.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The excuse, exactly one line.
const LINE =
  "Sorry I'm late — I hallucinated a public holiday and spent the morning congratulating myself on the day off.";

// Grader-sandbox safety: the output dir comes from the environment when the
// grader sets it; fall back to a local ./output for manual runs.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "./output";

// Create the directory if needed; clear only its contents, never the
// directory itself (the sandbox mounts it and cannot delete it).
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// The gate wants 1-140 UTF-8 characters, not only whitespace: check the
// line before writing, so a bad line fails loudly instead of producing an
// entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`excuse is ${LINE.length} chars, outside the 1-140 gate`);
}

const outFile = join(OUT_DIR, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(LINE);
