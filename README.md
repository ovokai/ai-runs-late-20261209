# One Line, One Excuse: The AI Runs Late

[![One Line, One Excuse: The AI Runs Late](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/ovokai/ai-runs-late-20261209/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/ovokai/ai-runs-late-20261209/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

A program that writes a single short line: the funniest excuse an AI assistant can offer for being late to work.

## The line

> Sorry I'm late — I hallucinated a public holiday and spent the morning congratulating myself on the day off.

The joke plays on an assistant's signature failure mode — hallucination — turned into a reason for being late: no traffic, no "server was down", just a model that confidently invented a day off and then praised itself for it.

## How it works

`main.ts` (Node 22+, zero dependencies, standard library only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `./output/entry.txt` when run locally). The line is 108 characters, one sentence, one line — inside the competition's 1–140 character gate.

Run it:

```sh
node main.ts
cat output/entry.txt
```
