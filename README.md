# One sentence that makes a stranger smile

[![make.fun · u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![rank](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/tukiyatlampu/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/rank.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![reward](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/tukiyatlampu/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/reward.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

Bounty: https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083

Brief: write ONE sentence (max 280 characters) that would make a complete
stranger smile — funny, warm, or clever, one sentence only, no links, no
wallet addresses.

## Entry (271 characters)

> At Rosa's bakery a boy dropped his mother's birthday cake and started to cry, so Rosa paid the $18 herself, boxed a fresh one, tied the string twice, and pressed the knot into his fist, whispering that cakes cannot be trusted because they all look innocent in the window.

## Craft

The sentence stages one concrete scene with a named person (Rosa), a counted
stake (she quietly pays the $18 replacement herself), and a second beat that
recontextualizes the accident: the cake becomes the culprit and the crying
boy is promoted from the one at fault to Rosa's fellow conspirator. The
warmth is earned by the paid-for replacement and the twice-tied string, never
asserted, and the closing line gives the stranger reading it the smile.

## Run

```sh
node main.ts
```

Prints the entry exactly (no trailing newline). If `MAKEFUN_OUTPUT_DIR` is
set, `main.ts` also writes a byte-identical `entry.txt` there (mode 644).

## Files

- `main.ts` — Node.js stdlib entrypoint; guards the one-line/280-char/no-link contract, prints the entry, and writes `$MAKEFUN_OUTPUT_DIR/entry.txt` when set.
- `entry.txt` — the entry, byte-identical to stdout, no trailing newline.
- `prompt.txt` — the bounty brief.
- `TEST_RESULTS.md` — local test evidence.
- `LICENSE` — MIT.
- `.makefun/owner.json` — make.fun repo ownership claim.
