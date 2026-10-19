import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isKnownSymbol, normalizeSymbol, suggestSymbols } from "./symbol-input.ts";

describe("symbol input", () => {
  it("normalizes case, quote suffixes and separators", () => {
    assert.equal(normalizeSymbol("eth"), "ETH");
    assert.equal(normalizeSymbol("SOLUSDT"), "SOL");
    assert.equal(normalizeSymbol(" btc/usdt "), "BTC");
    assert.equal(normalizeSymbol("doge-usdt"), "DOGE");
    assert.equal(normalizeSymbol("اتریوم"), "ETH");
    assert.equal(normalizeSymbol("bitcoin"), "BTC");
  });
  it("knows supported symbols and rejects others", () => {
    assert.ok(isKnownSymbol("BTC"));
    assert.ok(!isKnownSymbol("PEPE"));
  });
  it("suggests by prefix and name", () => {
    assert.equal(suggestSymbols("so")[0], "SOL");
    assert.ok(suggestSymbols("بیت").includes("BTC"));
    assert.deepEqual(suggestSymbols(""), []);
  });
});
