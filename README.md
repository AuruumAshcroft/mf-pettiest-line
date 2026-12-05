# The Pettiest Line a Program Ever Delivered

[![make.fun · u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/AuruumAshcroft/mf-pettiest-line/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/AuruumAshcroft/mf-pettiest-line/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

A make.fun entry for ["The Pettiest Line a Program Ever Delivered"](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c) — one line, capped at 140 characters, naming the pettiest thing a piece of software has ever done to a person.

## The entry

> The form asked 'Are you still there?' then logged me out while I was typing the answer.

A session-timeout dialog asks a question and punishes you for answering it: the question itself is the trap.

## How it works

`main.ts` (Node, stdlib only) writes the line to `/output/entry.txt`, after two guards:

- **Gate guard:** the entry must be UTF-8 text, 1–140 characters, a single line, not only whitespace.
- **Criterion-1 guard:** the line must name a software actor (form/app/program/update/browser) doing something to a first-person victim (me/my) — the judge's first criterion is that the line tells of a petty thing a piece of software did to a person.

Run it with `node main.ts`.
