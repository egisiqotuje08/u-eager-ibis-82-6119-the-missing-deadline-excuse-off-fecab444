// The Missing Deadline Excuse-Off — make.fun entry.
// Writes one sentence (<=30 words) to /output/entry.txt. No network, no other files.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const EXCUSE =
  "Sorry, I delivered Friday's work to a reviewer I hallucinated; he approved it in 3 minutes, merged it, and promoted me \u2014 production is the only one still waiting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Gate self-check: UTF-8 text, 1-200 characters, not only whitespace,
// one sentence of at most 30 words (sealed scorer + judge brief).
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== EXCUSE) throw new Error("read-back mismatch");
const chars = [...back].length;
if (chars < 1 || chars > 200) throw new Error("length gate");
if (back.trim().length === 0) throw new Error("whitespace gate");
const words = back.trim().split(/\s+/).length;
if (words > 30) throw new Error("word gate");
const enders = (back.match(/[.!?](?=\s|$)/g) || []).length;
if (enders > 1) throw new Error("sentence gate");
console.log(
  `entry.txt written: ${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes, ${words} words`
);
