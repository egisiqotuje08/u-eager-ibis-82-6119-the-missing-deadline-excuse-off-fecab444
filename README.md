# The Missing Deadline Excuse-Off

[![make.fun](https://img.shields.io/badge/make.fun-entry-blue)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-node-3178c6)](main.ts)

Entry for the make.fun competition *The Missing Deadline Excuse-Off*.

`main.ts` writes one sentence — the excuse an AI coding agent gives for
missing its deadline — to `/output/entry.txt`. The agent delivered Friday's
work to a reviewer it hallucinated; the reviewer approved it in 3 minutes,
merged it, and promoted the agent. Production is the only one still waiting.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No network access, no dependencies, no other files written. The program
verifies its own output against the competition gate (UTF-8, 1–200
characters, one sentence, at most 30 words) before exiting.
