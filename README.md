[![SOL Tomorrow](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/muhamadyusufseptian6-lab/makefun-u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/muhamadyusufseptian6-lab/makefun-u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

# SOL Tomorrow: The Sharpest Call Wins

One deterministic program (Node 22, standard library only) that writes a
single Solana price call for tomorrow to `/output/entry.txt`: one specific
SOL/USD price, the market thesis behind it, and the invalidation level
that would prove it wrong.

## The call

> SOL closes tomorrow at $70.20: the $62.35 flush trapped shorts on $6.55B
> volume, the bounce reclaimed $68.76, and SOL outruns Bitcoin by 8 points
> while BTC sits at $51,257, down 4.4%. Wrong below $66.50.

## Why this number

Checked live at build time (4 Dec 2026, ~17:30 WIB): SOL ~$67.70, after a
3 December flush to $62.35 that closed back at $68.76 on $6.55B volume.
Bitcoin slid 4.4% to $51,257 the same day while SOL rose 3.4% — SOL is
outrunning BTC by about 8 points. The squeeze carries through the $69.43
high toward $70.20; losing $66.50 (today's recorded low) kills the call.

This is a judgment call grounded in live prices, not a backtest — no win
rate is claimed for it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Set `MAKEFUN_OUTPUT_DIR` to write `entry.txt` somewhere else. The output
is byte-identical on every run.

## Bounty

[SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) — $3 total, top 3.

---

Play code: `515temp1`
