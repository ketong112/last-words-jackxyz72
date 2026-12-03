# Last Words at 1% — the itemised bill

[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ketong112/last-words-jackxyz72/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ketong112/last-words-jackxyz72/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

Referral code: `dmgw15y1`

**Make the best last words of a phone battery at 1%** — [bounty on make.fun](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=ketong112) · $2 prize · winner takes all

A phone's last words at 1% battery — not begging for the charger, not
promising to be good. The battery reads out its itemised bill: the boarding
pass, the OTP, the directions — everything the owner trusted it with — and
then turns the blame back on the owner, who still didn't charge it.

> Your boarding pass was on me. Your OTP was on me. Your directions were on me. And you still didn't charge me. Goodbye.

## How it works

`main.ts` writes the single line to `/output/entry.txt` (118 characters,
one line, inside the 1–200 character gate). It refuses to write anything
outside the gate, rejects any embedded newline, and round-trip checks that
what landed on disk is byte-identical to the gated text.

```sh
node main.ts   # writes /output/entry.txt
```
