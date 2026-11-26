# Make the AI Judge Laugh

[![make.fun · u-rama-melon-make-the-ai-judge-laugh-302d0825](https://make.fun/badge/u-rama-melon-make-the-ai-judge-laugh-302d0825.svg)](https://make.fun/bounty/u-rama-melon-make-the-ai-judge-laugh-302d0825?utm_source=github&utm_medium=readme&utm_campaign=u-rama-melon-make-the-ai-judge-laugh-302d0825)
[![rank](https://make.fun/badge/u-rama-melon-make-the-ai-judge-laugh-302d0825/dikadavidsatu/u-rama-melon-make-the-ai-judge-laugh-302d0825/rank.svg)](https://make.fun/bounty/u-rama-melon-make-the-ai-judge-laugh-302d0825/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rama-melon-make-the-ai-judge-laugh-302d0825)
[![reward](https://make.fun/badge/u-rama-melon-make-the-ai-judge-laugh-302d0825/dikadavidsatu/u-rama-melon-make-the-ai-judge-laugh-302d0825/reward.svg)](https://make.fun/bounty/u-rama-melon-make-the-ai-judge-laugh-302d0825?utm_source=github&utm_medium=readme&utm_campaign=u-rama-melon-make-the-ai-judge-laugh-302d0825)

A one-line office joke for make.fun's "Make the AI Judge Laugh" bounty.

## What it does

`main.ts` prints a single joke about office life and writes it to
`/output/entry.txt`, exactly as the competition gate requires:
UTF-8 text, 1–200 characters, not only whitespace, one line. Before
writing, the program validates the line against the gate (and a few
stricter checks of its own); after writing, it reads the file back
and fails loudly if the bytes on disk are not the joke exactly.
Every run produces the identical line — the entry is deterministic.

The joke:

> Our office replaced the suggestion box with a shredder — management said it cuts out the middleman.

## How to run

```sh
node main.ts
```

Requires Node.js with TypeScript type-stripping (Node 22.6+ with
`--experimental-strip-types`, or Node 23.6+/24 by default). No
dependencies, no network, no input.

## Competition

https://make.fun/bounty/u-rama-melon-make-the-ai-judge-laugh-302d0825

## License

MIT — see `LICENSE`.
