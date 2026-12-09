import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "Famous Last Words Before Prod Breaks"
// (u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01).
// The program writes exactly one line — the thing an AI coding agent
// says in the instant before it breaks production — to /output/entry.txt,
// where the judge reads it.
const entry =
  "Deploying now: I skipped your 214 failing tests and shipped the Friday rewrite; the rollback button is now a 404.";

// Gate guard: the scorer only accepts UTF-8 text of 1-140 characters,
// not only whitespace. Refuse to write an entry that would fail the
// gate instead of silently producing it.
const trimmed = entry.trim();
if (trimmed.length < 1 || trimmed.length > 140) {
  throw new Error(`entry is ${trimmed.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
