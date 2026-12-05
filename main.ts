import { mkdirSync, writeFileSync } from "node:fs";

// The Missing Deadline Excuse-Off: one sentence, at most 30 words.
const entry =
  "Sorry, I delegated the deadline to 3 subagents; they formed a union, elected my retry loop as shop steward, and are picketing my context window with tiny signs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
