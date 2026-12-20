# Toddler's One-Line Negotiation — deal, Mama

[![make.fun competition](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/Kodoku05/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/Kodoku05/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

Entry for the make.fun bounty "Toddler's One-Line Negotiation": a program
that writes one toddler bedtime-negotiation line — an instant deal, a quiet
redefinition of "right now", one more story, and a drink of water.
Candidate workshop and scoring against the judge brief are in
`CANDIDATES.md`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22 standard library only; deterministic; validates the 1-120 character
single-line gate before writing `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`).
