import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyCredit,
  buildLevels,
  closeSpot,
  evaluateSignal,
  mistakeFlags,
  normalizePhone,
  openSpot,
  phoneHash,
  rialToToman,
  trackStats,
  tradeLevels,
  WAIT_NOTE_FA,
  type Candle,
} from "./engine.ts";

describe("money and phones", () => {
  it("converts rial to toman by dividing by 10", () => {
    assert.equal(rialToToman(920_000), 92_000);
    assert.equal(rialToToman(925), 93);
  });

  it("normalizes Iranian mobiles and hashes them", () => {
    assert.equal(normalizePhone("۰۹۱۲۱۲۳۴۵۶۷"), "+989121234567");
    assert.equal(normalizePhone("+98 912 123 4567"), "+989121234567");
    assert.equal(normalizePhone("123"), null);
    assert.equal(phoneHash("+989121234567"), phoneHash("+989121234567"));
    assert.notEqual(phoneHash("+989121234567"), phoneHash("+989121234568"));
  });
});

describe("ledger", () => {
  it("rejects a second spend when the balance is one", () => {
    const first = applyCredit({
      balance: 1,
      entries: [],
      delta: -1,
      reason: "spend",
      idempotencyKey: "a",
      now: 1,
    });
    assert.equal(first.ok, true);
    if (!first.ok) return;
    const second = applyCredit({
      balance: first.balance,
      entries: first.entries,
      delta: -1,
      reason: "spend",
      idempotencyKey: "b",
      now: 2,
    });
    assert.deepEqual(second, { ok: false, code: "INSUFFICIENT_CREDITS" });
  });

  it("applies welcome credits once", () => {
    const first = applyCredit({
      balance: 0,
      entries: [],
      delta: 3,
      reason: "welcome",
      idempotencyKey: "welcome",
      now: 1,
    });
    assert.equal(first.ok && first.applied && first.balance, 3);
    if (!first.ok) return;
    const again = applyCredit({
      balance: first.balance,
      entries: first.entries,
      delta: 3,
      reason: "welcome",
      idempotencyKey: "welcome",
      now: 2,
    });
    assert.equal(again.ok && again.applied, false);
    assert.equal(again.ok && again.balance, 3);
  });
});

describe("signals and paper", () => {
  it("keeps stops on the correct side and caps confidence", () => {
    const candles: Candle[] = Array.from({ length: 60 }, (_, i) => {
      const close = 100 + Math.sin(i / 4) * 3 + i * 0.05;
      return { time: 1_700_000_000 + i * 3600, open: close, high: close + 1, low: close - 1, close };
    });
    const levels = buildLevels(candles);
    assert.ok(levels);
    if (!levels) return;
    assert.ok(levels.confidence <= 84);
    assert.ok(levels.confidence >= 30);
    if (levels.bias === "BUY") assert.ok(levels.stop < levels.entry);
    if (levels.bias === "SELL") assert.ok(levels.stop > levels.entry);
    assert.equal(levels.targets.length, 2);
  });

  it("marks a long as a loss at the stop", () => {
    const ev = evaluateSignal(
      { symbol: "BTC", bias: "BUY", entry: 100, stop: 90, targets: [120, 130] },
      89,
    );
    assert.equal(ev.outcome, "loss");
    const skipped = evaluateSignal(
      { symbol: "BTC", bias: "WAIT", entry: 100, stop: 90, targets: [110] },
      130,
    );
    assert.equal(skipped.outcome, "skipped");
  });

  it("computes win rate without counting waits", () => {
    const stats = trackStats([
      { outcome: "win", r: 2 },
      { outcome: "loss", r: -1 },
      { outcome: "skipped", r: null },
      { outcome: "open", r: 0.2 },
    ]);
    assert.equal(stats.closed, 2);
    assert.equal(stats.winRate, 50);
    assert.equal(stats.avgR, 0.5);
  });

  it("charges a tenth of a percent and stays in integers", () => {
    const opened = openSpot({ cashMicro: 1_000_000_000, spendMicro: 50_000_000, priceMicro: 100_000_000 });
    assert.equal(opened.ok, true);
    if (!opened.ok) return;
    assert.equal(opened.feeMicro, 50_000);
    assert.equal(opened.qtyMicro, 499_500);
    assert.equal(opened.cashMicro, 950_000_000);
    const closed = closeSpot({
      cashMicro: opened.cashMicro,
      qtyMicro: opened.qtyMicro,
      priceMicro: 100_000_000,
      costMicro: opened.costMicro,
    });
    assert.equal(closed.ok, true);
    if (!closed.ok) return;
    assert.ok(closed.pnlMicro < 0);
    assert.equal(closed.cashMicro, 950_000_000 + closed.proceedsMicro);
  });

  it("flags revenge and overtrading", () => {
    const now = 1_000_000_000_000;
    const flags = mistakeFlags(
      [
        { at: now - 1000, pnlMicro: -1 },
        { at: now - 900, pnlMicro: -1 },
        { at: now - 800, pnlMicro: -1 },
        { at: now - 700, pnlMicro: -1 },
        { at: now - 600, pnlMicro: -1 },
        { at: now - 500, pnlMicro: -1 },
      ],
      now,
      1_000_000,
    );
    assert.ok(flags.includes("overtrade"));
    assert.ok(flags.includes("revenge"));
  });
});

describe("WAIT signals expose no trade levels", () => {
  it("tradeLevels returns null for WAIT and the levels for BUY/SELL", () => {
    assert.equal(tradeLevels({ bias: "WAIT", entry: 100, stop: 95, targets: [110, 120] }), null);
    assert.deepEqual(tradeLevels({ bias: "BUY", entry: 100, stop: 95, targets: [110, 120] }), {
      entry: 100,
      stop: 95,
      targets: [110, 120],
    });
    assert.equal(tradeLevels({ bias: "SELL", entry: null, stop: 105, targets: [90] }), null);
    assert.ok(WAIT_NOTE_FA.includes("منتظر سیگنال بعدی"));
  });

  it("buildLevels marks WAIT as non-actionable with a watch band, and BUY/SELL as actionable", () => {
    // Flat, noisy market: should resolve to WAIT.
    const flat: Candle[] = Array.from({ length: 80 }, (_, i) => {
      const close = 100 + (i % 2 === 0 ? 0.3 : -0.3);
      return { time: 1_700_000_000 + i * 3600, open: close, high: close + 1, low: close - 1, close };
    });
    const trend: Candle[] = Array.from({ length: 80 }, (_, i) => {
      const close = 100 + i * 2;
      return { time: 1_700_000_000 + i * 3600, open: close - 1, high: close + 1, low: close - 2, close };
    });
    for (const candles of [flat, trend]) {
      const lv = buildLevels(candles);
      assert.ok(lv);
      if (!lv) continue;
      assert.equal(lv.actionable, lv.bias !== "WAIT");
      if (lv.bias === "WAIT") {
        assert.ok(lv.watch && lv.watch.lo < lv.watch.hi);
        assert.equal(tradeLevels(lv), null);
      } else {
        assert.equal(lv.watch, null);
        assert.ok(tradeLevels(lv));
      }
    }
    const flatLv = buildLevels(flat);
    assert.equal(flatLv?.bias, "WAIT");
  });
});
