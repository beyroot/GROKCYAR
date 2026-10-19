import { COINS } from "./coins.ts";

/** Symbols the analysis server accepts (same order as the server's list; plan limits use this order). */
export const KNOWN_SYMBOLS: readonly string[] = Object.keys(COINS);

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/**
 * Normalize free-typed input to a base symbol: "eth" -> "ETH", "SOLUSDT" -> "SOL",
 * "btc/usdt", "BTC-USDT", " doge usdt " -> base symbol. Persian coin names map too.
 */
export function normalizeSymbol(raw: string): string {
  const trimmed = raw.trim();
  const byName = Object.values(COINS).find((c) => c.nameFa === trimmed || c.name.toLowerCase() === trimmed.toLowerCase());
  if (byName) return byName.symbol;
  let s = trimmed
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .toUpperCase()
    .replace(/[\s/\\\-_.:]+/g, "");
  if (s.length > 4 && /(USDT|USDC|USD|IRT|TMN)$/.test(s)) s = s.replace(/(USDT|USDC|USD|IRT|TMN)$/, "");
  return s.replace(/[^A-Z0-9]/g, "");
}

export function isKnownSymbol(symbol: string): boolean {
  return KNOWN_SYMBOLS.includes(symbol);
}

/** Up to `limit` suggestions for the typed text (symbol prefix first, then name matches). */
export function suggestSymbols(raw: string, limit = 6): string[] {
  const q = raw.trim();
  if (!q) return [];
  const sym = normalizeSymbol(q);
  const lower = q.toLowerCase();
  const scored = Object.values(COINS)
    .map((c) => {
      let score = -1;
      if (sym && c.symbol === sym) score = 0;
      else if (sym && c.symbol.startsWith(sym)) score = 1;
      else if (c.name.toLowerCase().startsWith(lower) || c.nameFa.startsWith(q)) score = 2;
      else if (c.name.toLowerCase().includes(lower) || c.nameFa.includes(q)) score = 3;
      return { s: c.symbol, score };
    })
    .filter((x) => x.score >= 0)
    .sort((a, b) => a.score - b.score);
  return scored.slice(0, limit).map((x) => x.s);
}
