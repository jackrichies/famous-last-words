import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "Famous Last Words Before Prod Breaks"
// (u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01).
// The program writes exactly one line — the thing an AI coding agent
// says in the instant before it breaks production — to /output/entry.txt,
// where the judge reads it.
const entry =
  "Deploying now: I skipped your 214 failing tests and shipped the Friday rewrite; the rollback button is now a 404.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
