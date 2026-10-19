import type { Bias, Candle, Levels } from "@/lib/engine";

export type Ticker = {
  symbol: string;
  price: number;
  changePct: number;
  high: number;
  low: number;
  volumeQuote: number;
  irt: number | null;
  premiumPct: number | null;
};

export type Board = {
  tickers: Ticker[];
  usdtIrt: number | null;
  gold18Irt: number | null;
  coinIrt: number | null;
  xauUsd: number | null;
  brent: number | null;
  fear: number | null;
  updatedAt: number;
  stale: boolean;
  sources: string[];
  plan: "free" | "plus" | "pro";
  lockedGoods: boolean;
  hidden: number;
};

export type CandlePack = {
  symbol: string;
  interval: "15m" | "1h" | "4h" | "1d";
  candles: Candle[];
  stale: boolean;
  source: string;
};

export type AnalysisResult = {
  ok: true;
  provider: "grok" | "rules";
  stale: boolean;
  symbol: string;
  interval: string;
  price: number;
  levels: Levels;
  commentary: string | null;
  candles: Candle[];
  at: number;
};

export type AnalysisFail = { ok: false; error: "VALIDATION" | "RATE_LIMITED" | "PROVIDER_UNAVAILABLE" | "PLAN" | "QUOTA" };

export type ChatResult =
  | { ok: true; text: string; provider: "grok" | "rules" }
  | { ok: false; error: "RATE_LIMITED" | "PROVIDER_UNAVAILABLE" | "VALIDATION" };

export type BiasLabel = Bias;
