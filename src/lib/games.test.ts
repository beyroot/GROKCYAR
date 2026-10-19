import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  availablePeriods, canPredict, canSpin, closeDaysAgo, createDuel, DAY_MS, duelStatus, levelOf, LEVELS,
  pickPrize, predictionScore, predictionStreak, resolvePrediction, WHEEL_PRIZES, whatIf, type Bar, type Prediction,
} from "./games.ts";

const base: Prediction = { day: "2026-10-15", symbol: "BTC", dir: "up", price: 100, at: 1_000 };

describe("prediction", () => {
  it("allows one pick per day", () => {
    assert.ok(canPredict([], "2026-10-15"));
    assert.ok(!canPredict([base], "2026-10-15"));
    assert.ok(canPredict([base], "2026-10-16"));
  });
  it("resolves only after 24h, flat counts as loss", () => {
    assert.equal(resolvePrediction(base, 120, 1_000 + DAY_MS - 1).result, undefined);
    assert.equal(resolvePrediction(base, 120, 1_000 + DAY_MS).result?.win, true);
    assert.equal(resolvePrediction(base, 100, 1_000 + DAY_MS).result?.win, false);
    assert.equal(resolvePrediction({ ...base, dir: "down" }, 90, 1_000 + DAY_MS).result?.win, true);
  });
  it("counts streak and score", () => {
    const w = (at: number, win: boolean): Prediction => ({ ...base, at, result: { price: 1, win, at } });
    const list = [w(1, false), w(2, true), w(3, true)];
    assert.equal(predictionStreak(list), 2);
    assert.deepEqual(predictionScore(list), { played: 3, wins: 2, rate: 67 });
  });
});

describe("levels", () => {
  it("starts at Rookie and ends at Whale", () => {
    assert.equal(levelOf(0).name.fa, "تازه‌کار");
    assert.equal(levelOf(150).level, 2);
    assert.equal(levelOf(200).progress, 50);
    assert.equal(levelOf(999999).name.fa, "نهنگ");
    assert.equal(levelOf(999999).next, null);
    assert.equal(LEVELS.length, 7);
  });
});

describe("wheel", () => {
  it("one spin per day", () => {
    assert.ok(canSpin(null, "2026-10-15"));
    assert.ok(!canSpin("2026-10-15", "2026-10-15"));
    assert.ok(canSpin("2026-10-14", "2026-10-15"));
  });
  it("maps randoms to valid prizes", () => {
    assert.equal(pickPrize(0), 0);
    assert.equal(pickPrize(0.9999999), WHEEL_PRIZES.length - 1);
    assert.equal(pickPrize(1), WHEEL_PRIZES.length - 1);
  });
});

describe("what-if", () => {
  const day = 86400;
  const bars: Bar[] = Array.from({ length: 100 }, (_, i) => ({ time: i * day, close: 100 + i }));
  it("only offers periods covered by history", () => {
    assert.deepEqual(availablePeriods(bars), ["1w", "1m"].concat(bars.length > 91 ? ["3m"] : []));
    assert.equal(closeDaysAgo(bars, 365), null);
  });
  it("computes value from real closes", () => {
    const r = whatIf(bars, 100, 7);
    assert.ok(r);
    assert.equal(r.from.close, 192);
    assert.equal(r.to.close, 199);
    assert.ok(Math.abs(r.value - (100 / 192) * 199) < 1e-9);
    assert.equal(whatIf(bars, 0, 7), null);
    assert.equal(whatIf(bars, 100, 365), null);
  });
});

describe("duel", () => {
  it("runs for 7 days and reports pnl", () => {
    const d = createDuel("DABCDE", "host", 1000, 0);
    assert.deepEqual(duelStatus(d, 1100, DAY_MS), { pct: 10, done: false, daysLeft: 6 });
    assert.equal(duelStatus(d, 900, 8 * DAY_MS).done, true);
  });
});
