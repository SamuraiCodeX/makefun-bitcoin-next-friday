// One number, one reason: Bitcoin next Friday.
// The bounty asks for a single checkable price call for next
// Friday, 18 December 2026, plus the one reason behind it. The
// call here is $48,900, and the reason is that buyers keep
// holding the $46,700 low after a $10B flush of Q4 longs, so
// the bounce still has room to run. A number with one reason
// beats a range or a vague direction — the judge can verify it.
//
// The figures come from the live market on 13 December 2026:
// BTC around $47,600-48,000 (Binance $47,623 at 00:02 UTC,
// daily high $48,288) after that $10B Q4 long-liquidation
// flush, with the $46,700 low defended. This file only carries
// the line through the gate (1-160 characters) into entry.txt,
// using the Node standard library alone: no network, no clock,
// no randomness, same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE = { low: 1, high: 160 };

const FORECAST =
  "Bitcoin: $48,900 next Friday - buyers keep defending the $46,700 low after $10B of Q4 long liquidations flushed out, so the bounce has room to run.";

function inGate(text) {
  if (text.trim().length === 0) return false;
  if (/[\n\r]/.test(text)) return false;
  return text.length >= GATE.low && text.length <= GATE.high;
}

function writeForecast() {
  if (!inGate(FORECAST)) {
    throw new Error(
      `forecast is ${FORECAST.length} characters; the gate wants ${GATE.low}-${GATE.high}`,
    );
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), FORECAST, "utf8");
}

writeForecast();
