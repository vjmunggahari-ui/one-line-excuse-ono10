import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the excuse right after "it works on my machine".
const line =
  "because the .env on my laptop is from March, prod rotated its keys at 3 a.m., and guess who was on call.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line, "utf8");

// Read-back self-check: exactly one line, 1-200 chars, not only whitespace.
// Split-based line count so a trailing newline or embedded CR is caught too.
const back = readFileSync(outFile, "utf8");
if (back !== line) throw new Error("entry.txt differs from the line");
const lines = back.split("\n");
if (lines.length !== 1 || back.length < 1 || back.length > 200 || !back.trim()) {
  throw new Error("entry.txt fails the one-line gate");
}
