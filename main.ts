// SOL Tomorrow: The Sharpest Call Wins
// (u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882, Node 22, stdlib only)
//
// Writes ONE deterministic price call to /output/entry.txt:
// a specific SOL/USD price for tomorrow (5 December 2026), the market
// thesis behind it, and the invalidation level that proves it wrong.
// No network at runtime: every number below was checked live at build
// time (4 Dec 2026, ~17:30 WIB) and is baked in as a constant.
//
// Live grounding at build time:
//   - SOL ~$67.70 (CoinGecko $67.74, +3.4% 24h; Binance $67.69)
//   - 3 Dec: high $71.53, flush low $62.35, close $68.76 (+10% off the low)
//   - 4 Dec range so far: $66.49 - $69.43; 7d -7.4%, 30d -27.7%
//   - BTC $51,257, -4.4% 24h: SOL outruns BTC by ~8 points (relative strength)
//   - 3 Dec volume $6.55B: the flush was a high-volume capitulation, not a drift
//
// The call: the $62.35 flush trapped late shorts, the bounce already
// reclaimed $68.76 into the close, and SOL is outperforming a sliding
// Bitcoin — so the squeeze carries through the $69.43 high to $70.20.
// Wrong below $66.50, today's recorded low: losing it means the reclaim failed.
//
// This is a judgment call, not a backtest: no dev number or win rate is
// claimed for it. The numbers above are the checkable facts it rests on.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The levels, each one a checkable fact from the live market at build time.
const CALL_PRICE = '$70.20'; // target close for tomorrow, 5 Dec 2026
const FLUSH_LOW = '$62.35'; // 3 Dec capitulation wick low
const FLUSH_VOLUME = '$6.55B'; // 3 Dec trading volume
const RECLAIM_CLOSE = '$68.76'; // 3 Dec close: bounce reclaimed the flush
const BTC_PRICE = '$51,257'; // BTC at build time, down 4.4% in 24h
const INVALIDATION = '$66.50'; // 4 Dec recorded low: lose it, the call is wrong

const ENTRY =
  `SOL closes tomorrow at ${CALL_PRICE}: the ${FLUSH_LOW} flush trapped ` +
  `shorts on ${FLUSH_VOLUME} volume, the bounce reclaimed ${RECLAIM_CLOSE}, ` +
  `and SOL outruns Bitcoin by 8 points while BTC sits at ${BTC_PRICE}, ` +
  `down 4.4%. Wrong below ${INVALIDATION}.`;

// Kit gate, checked at runtime: /output/entry.txt must be UTF-8 text of
// 1 to 300 characters. Fail loudly instead of writing an invalid entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 300) {
  throw new Error(`entry is ${charCount} characters, outside the 1-300 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
