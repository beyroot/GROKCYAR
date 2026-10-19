import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { analysesToday, planAllowsSymbol, readPlan } from "@/lib/account.functions";
import { authMiddleware } from "@/lib/auth/middleware";
import { buildLevels, rialToToman, roundPrice, synthCandles, type Candle } from "@/lib/engine";
import type { AnalysisFail, AnalysisResult, Board, CandlePack, ChatResult, Ticker } from "@/lib/market-types";
import { PLAN_RULES } from "@/lib/plans";

const SYMBOLS = [
  "BTC",
  "ETH",
  "SOL",
  "BNB",
  "XRP",
  "TON",
  "DOGE",
  "ADA",
  "AVAX",
  "TRX",
  "LTC",
  "LINK",
  "DOT",
  "ATOM",
  "UNI",
  "NEAR",
  "APT",
  "SUI",
  "ARB",
  "OP",
  "FIL",
  "SHIB",
  "POL",
] as const;

const SEED_USD: Record<string, number> = {
  BTC: 67240,
  ETH: 3510,
  SOL: 178,
  BNB: 610,
  XRP: 0.62,
  TON: 5.4,
  DOGE: 0.18,
  ADA: 0.72,
  AVAX: 36,
  TRX: 0.16,
  LTC: 86,
  LINK: 15,
  DOT: 7,
  ATOM: 8,
  UNI: 8,
  NEAR: 5,
  APT: 9,
  SUI: 2,
  ARB: 0.8,
  OP: 1.6,
  FIL: 5,
  SHIB: 0.00002,
  POL: 0.45,
};

type Cache<T> = { at: number; data: T };
const boardCache: { current: Cache<Board> | null } = { current: null };
const candleCache = new Map<string, Cache<CandlePack>>();
const hits: number[] = [];

function limited(): boolean {
  const now = Date.now();
  while (hits.length && now - hits[0] > 60_000) hits.shift();
  if (hits.length >= 10) return true;
  hits.push(now);
  return false;
}

async function fetchJson(url: string, ms = 4000): Promise<unknown | null> {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(ms),
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function num(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() && Number.isFinite(Number(v))) return Number(v);
  return null;
}

function seedBoard(stale: boolean, sources: string[]): Board {
  const usdtIrt = 92_400;
  const tickers: Ticker[] = SYMBOLS.map((symbol) => {
    const price = SEED_USD[symbol] ?? 1;
    const irt = Math.round(price * usdtIrt);
    return {
      symbol,
      price,
      changePct: 0,
      high: roundPrice(price * 1.02),
      low: roundPrice(price * 0.98),
      volumeQuote: 0,
      irt,
      premiumPct: null,
    };
  });
  return {
    tickers,
    usdtIrt,
    gold18Irt: 7_150_000,
    coinIrt: 78_000_000,
    xauUsd: 3380,
    brent: 74,
    fear: null,
    updatedAt: Date.now(),
    stale,
    sources,
    plan: "free",
    lockedGoods: false,
    hidden: 0,
  };
}

async function loadBoard(): Promise<Board> {
  const now = Date.now();
  if (boardCache.current && now - boardCache.current.at < 15_000) return boardCache.current.data;

  const pairs = SYMBOLS.map((s) => `${s}USDT`);
  const encoded = encodeURIComponent(JSON.stringify(pairs));
  const [vision, binance, okx, nobitex, fearRaw, goldRaw, goldFut, oilRaw] = await Promise.all([
    fetchJson(`https://data-api.binance.vision/api/v3/ticker/24hr?symbols=${encoded}`),
    fetchJson(`https://api.binance.com/api/v3/ticker/24hr?symbols=${encoded}`, 2500),
    fetchJson("https://www.okx.com/api/v5/market/tickers?instType=SPOT", 2500),
    fetchJson("https://apiv2.nobitex.ir/market/stats", 1600),
    fetchJson("https://api.alternative.me/fng/?limit=1", 2500),
    fetchJson("https://api.gold-api.com/price/XAU", 2500),
    fetchJson("https://query1.finance.yahoo.com/v8/finance/chart/GC=F?interval=1d&range=1d", 2500),
    fetchJson("https://query1.finance.yahoo.com/v8/finance/chart/BZ=F?interval=1d&range=1d", 2500),
  ]);

  const sources: string[] = [];
  const bySymbol = new Map<string, { price: number; changePct: number; high: number; low: number; volumeQuote: number }>();

  if (Array.isArray(vision) || Array.isArray(binance)) {
    sources.push(Array.isArray(vision) ? "binance-vision" : "binance");
    for (const row of (Array.isArray(vision) ? vision : binance) as unknown[]) {
      if (!row || typeof row !== "object") continue;
      const rec = row as Record<string, unknown>;
      const pair = String(rec.symbol ?? "");
      if (!pair.endsWith("USDT")) continue;
      const symbol = pair.slice(0, -4);
      const price = num(rec.lastPrice);
      if (price == null) continue;
      bySymbol.set(symbol, {
        price,
        changePct: num(rec.priceChangePercent) ?? 0,
        high: num(rec.highPrice) ?? price,
        low: num(rec.lowPrice) ?? price,
        volumeQuote: num(rec.quoteVolume) ?? 0,
      });
    }
  }

  if (bySymbol.size === 0 && okx && typeof okx === "object") {
    const rows = (okx as { data?: Record<string, unknown>[] }).data;
    if (Array.isArray(rows)) {
      sources.push("okx");
      for (const rec of rows) {
        const inst = String(rec.instId ?? "");
        if (!inst.endsWith("-USDT")) continue;
        const symbol = inst.slice(0, -5);
        if (!SYMBOLS.includes(symbol as (typeof SYMBOLS)[number])) continue;
        const price = num(rec.last);
        const open = num(rec.open24h);
        if (price == null) continue;
        bySymbol.set(symbol, {
          price,
          changePct: open ? ((price - open) / open) * 100 : 0,
          high: num(rec.high24h) ?? price,
          low: num(rec.low24h) ?? price,
          volumeQuote: num(rec.volCcy24h) ?? 0,
        });
      }
    }
  }

  let usdtIrt: number | null = null;
  const localIrt = new Map<string, number>();
  if (nobitex && typeof nobitex === "object") {
    const stats = (nobitex as { stats?: Record<string, Record<string, unknown>> }).stats;
    if (stats) {
      sources.push("nobitex");
      const usdtRial = num(stats["usdt-rls"]?.latest);
      if (usdtRial && usdtRial > 0) usdtIrt = rialToToman(usdtRial);
      for (const symbol of SYMBOLS) {
        const row = stats[`${symbol.toLowerCase()}-rls`];
        const latest = num(row?.latest);
        if (latest && latest > 0) localIrt.set(symbol, rialToToman(latest));
      }
    }
  }

  if (bySymbol.size === 0) {
    const seeded = seedBoard(true, sources.length ? sources : ["seed"]);
    boardCache.current = { at: now, data: seeded };
    return seeded;
  }

  const tickers: Ticker[] = SYMBOLS.filter((s) => bySymbol.has(s)).map((symbol) => {
    const row = bySymbol.get(symbol)!;
    const irt = localIrt.get(symbol) ?? (usdtIrt ? Math.round(row.price * usdtIrt) : null);
    let premiumPct: number | null = null;
    const local = localIrt.get(symbol);
    if (local && usdtIrt && row.price > 0) {
      const globalIrt = row.price * usdtIrt;
      premiumPct = Math.round(((local / globalIrt - 1) * 100) * 100) / 100;
    }
    return { symbol, ...row, irt, premiumPct };
  });

  let fear: number | null = null;
  if (fearRaw && typeof fearRaw === "object") {
    const value = num((fearRaw as { data?: { value?: string }[] }).data?.[0]?.value);
    if (value != null) {
      fear = value;
      sources.push("fear-greed");
    }
  }

  let xauUsd: number | null = null;
  if (goldRaw && typeof goldRaw === "object") {
    const direct = num((goldRaw as { price?: unknown }).price);
    const legacy = num((goldRaw as { items?: { xauPrice?: unknown }[] }).items?.[0]?.xauPrice);
    const px = direct && direct > 200 ? direct : legacy;
    if (px) {
      xauUsd = px;
      sources.push("gold");
    }
  }
  if (xauUsd == null && goldFut && typeof goldFut === "object") {
    const meta = (goldFut as { chart?: { result?: { meta?: { regularMarketPrice?: unknown } }[] } }).chart
      ?.result?.[0]?.meta;
    const px = num(meta?.regularMarketPrice);
    if (px && px > 200) {
      xauUsd = px;
      sources.push("gold-fut");
    }
  }

  let brent: number | null = null;
  if (oilRaw && typeof oilRaw === "object") {
    const meta = (oilRaw as { chart?: { result?: { meta?: { regularMarketPrice?: number } }[] } }).chart
      ?.result?.[0]?.meta;
    const px = num(meta?.regularMarketPrice);
    if (px) {
      brent = px;
      sources.push("brent");
    }
  }

  const gold18Irt = xauUsd && usdtIrt ? Math.round((xauUsd / 31.1034768) * 0.75 * usdtIrt) : null;
  const coinIrt = xauUsd && usdtIrt ? Math.round((xauUsd / 31.1034768) * 8.133 * 0.9 * usdtIrt) : null;

  const board: Board = {
    tickers,
    usdtIrt,
    gold18Irt,
    coinIrt,
    xauUsd,
    brent,
    fear,
    updatedAt: now,
    stale: !sources.some((s) => s === "binance" || s === "binance-vision" || s === "okx"),
    sources,
    plan: "free",
    lockedGoods: false,
    hidden: 0,
  };
  boardCache.current = { at: now, data: board };
  return board;
}

const stepFor: Record<string, number> = { "15m": 900, "1h": 3600, "4h": 14400, "1d": 86400 };

async function loadCandles(symbol: string, interval: CandlePack["interval"]): Promise<CandlePack> {
  const key = `${symbol}:${interval}`;
  const hit = candleCache.get(key);
  if (hit && Date.now() - hit.at < 60_000) return hit.data;
  const pair = `${symbol}USDT`;
  const url = `https://data-api.binance.vision/api/v3/klines?symbol=${pair}&interval=${interval}&limit=150`;
  const raw = await fetchJson(url, 5000);
  const rows = Array.isArray(raw)
    ? raw
    : ((await fetchJson(
        `https://api.binance.com/api/v3/klines?symbol=${pair}&interval=${interval}&limit=150`,
        5000,
      )) as unknown);
  if (Array.isArray(rows) && rows.length > 30) {
    const candles: Candle[] = [];
    for (const row of rows) {
      if (!Array.isArray(row)) continue;
      const time = Math.floor(Number(row[0]) / 1000);
      const open = Number(row[1]);
      const high = Number(row[2]);
      const low = Number(row[3]);
      const close = Number(row[4]);
      if (![time, open, high, low, close].every(Number.isFinite)) continue;
      candles.push({ time, open, high, low, close });
    }
    const pack: CandlePack = { symbol, interval, candles, stale: false, source: "binance" };
    candleCache.set(key, { at: Date.now(), data: pack });
    return pack;
  }
  const board = await loadBoard();
  const price = board.tickers.find((t) => t.symbol === symbol)?.price ?? SEED_USD[symbol] ?? 100;
  const seed = symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const candles = synthCandles(price, 90, seed, stepFor[interval] ?? 3600, Math.floor(Date.now() / 1000));
  const pack: CandlePack = { symbol, interval, candles, stale: true, source: "synthetic" };
  candleCache.set(key, { at: Date.now(), data: pack });
  return pack;
}

function digitsOk(text: string, allowed: number[]): boolean {
  const normalized = text
    .replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/[٠-٩]/g, (c) => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)));
  const found = normalized.match(/\d+(?:[.,]\d+)?/g) ?? [];
  return found.every((token) => {
    const n = Number(token.replace(/,/g, ""));
    if (!Number.isFinite(n)) return false;
    if (n <= 100) return true;
    return allowed.some((a) => a > 0 && Math.abs(n - a) / a < 0.02);
  });
}

async function grokText(system: string, user: string, maxTokens: number): Promise<string | null> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return null;
  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(14_000),
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.4,
        max_tokens: maxTokens,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content;
    return typeof text === "string" ? text.trim() : null;
  } catch {
    return null;
  }
}

const CandleInput = z.object({
  symbol: z.string().trim().toUpperCase(),
  interval: z.enum(["15m", "1h", "4h", "1d"]),
});

const AnalysisInput = CandleInput.extend({
  locale: z.enum(["fa", "en"]),
  depth: z.enum(["quick", "deep"]),
  context: z.string().max(700).optional(),
});

const ChatInput = z.object({
  locale: z.enum(["fa", "en"]),
  message: z.string().trim().min(1).max(600),
  history: z.array(z.object({ role: z.enum(["user", "yar"]), text: z.string().max(800) })).max(8),
  context: z.string().max(700).optional(),
});

export const getMarketBoard = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const board = await loadBoard();
    const plan = await readPlan(context.userId);
    const rule = PLAN_RULES[plan];
    const shaped: Board = {
      ...board,
      plan,
      lockedGoods: !rule.goods,
      tickers: board.tickers.slice(0, rule.market),
      usdtIrt: rule.goods ? board.usdtIrt : null,
      gold18Irt: rule.goods ? board.gold18Irt : null,
      coinIrt: rule.goods ? board.coinIrt : null,
      xauUsd: rule.goods ? board.xauUsd : null,
      brent: rule.goods ? board.brent : null,
      fear: rule.goods ? board.fear : null,
      hidden: Math.max(0, board.tickers.length - rule.market),
    };
    return shaped;
  });

export const getCandles = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = CandleInput.safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    const symbol = parsed.data.symbol.replace(/USDT$/, "");
    if (!SYMBOLS.includes(symbol as (typeof SYMBOLS)[number])) throw new Error("VALIDATION");
    return { symbol, interval: parsed.data.interval };
  })
  .handler(async ({ context, data }): Promise<CandlePack> => {
    const plan = await readPlan(context.userId);
    if (!planAllowsSymbol(plan, data.symbol, SYMBOLS)) {
      return { symbol: data.symbol, interval: data.interval, candles: [], stale: true, source: "plan" };
    }
    return loadCandles(data.symbol, data.interval);
  });

export const createAnalysis = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = AnalysisInput.safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    const symbol = parsed.data.symbol.replace(/USDT$/, "");
    if (!SYMBOLS.includes(symbol as (typeof SYMBOLS)[number])) throw new Error("VALIDATION");
    return { ...parsed.data, symbol };
  })
  .handler(async ({ context, data }): Promise<AnalysisResult | AnalysisFail> => {
    if (limited()) return { ok: false, error: "RATE_LIMITED" };
    const plan = await readPlan(context.userId);
    if (!planAllowsSymbol(plan, data.symbol, SYMBOLS)) return { ok: false, error: "PLAN" };
    if (data.depth === "deep" && !PLAN_RULES[plan].deep) return { ok: false, error: "PLAN" };
    const used = await analysesToday(context.userId);
    const weight = data.depth === "deep" ? 2 : 1;
    if (used + weight > PLAN_RULES[plan].analysesPerDay) return { ok: false, error: "QUOTA" };
    const interval = data.depth === "deep" ? "4h" : data.interval;
    const pack = await loadCandles(data.symbol, interval);
    const levels = buildLevels(pack.candles);
    if (!levels) return { ok: false, error: "PROVIDER_UNAVAILABLE" };
    const price = pack.candles[pack.candles.length - 1]?.close ?? levels.entry;
    const lang = data.locale === "en" ? "English" : "Persian (Farsi)";
    const system = [
      "You are Yar, a calm crypto companion for retail traders.",
      `Write in ${lang}, second person, short and warm, never hype.`,
      "Never promise profit, never say guaranteed, never say 100 percent.",
      "Do not invent prices or indicators. You may repeat only numbers that appear in FACTS.",
      "Two or three short sentences. Mention the invalidation idea without new prices.",
      "This is analysis, not financial advice.",
    ].join(" ");
    const facts = [
      `Symbol ${data.symbol}. Bias ${levels.bias}. Confidence ${levels.confidence}.`,
      `Entry ${levels.entry}. Stop ${levels.stop}. Targets ${levels.targets.join(", ")}. R ${levels.rr}.`,
      `RSI ${levels.rsi}. ATR ${levels.atr}.`,
      `Reasons: ${(data.locale === "en" ? levels.reasons.en : levels.reasons.fa).join(" ")}`,
      data.context ? `User context: ${data.context}` : "",
      pack.stale ? "Market feed was delayed." : "",
    ]
      .filter(Boolean)
      .join("\n");
    let commentary = await grokText(system, facts, data.depth === "deep" ? 360 : 240);
    let provider: "grok" | "rules" = commentary ? "grok" : "rules";
    if (commentary && !digitsOk(commentary, [levels.entry, levels.stop, ...levels.targets, levels.atr ?? 0, price])) {
      commentary = null;
      provider = "rules";
    }
    return {
      ok: true,
      provider,
      stale: pack.stale,
      symbol: data.symbol,
      interval,
      price,
      levels,
      commentary,
      candles: pack.candles.slice(-90),
      at: Date.now(),
    };
  });

export const chatWithYar = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = ChatInput.safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ data }): Promise<ChatResult> => {
    if (limited()) return { ok: false, error: "RATE_LIMITED" };
    const board = await loadBoard();
    const market = board.tickers
      .slice(0, 8)
      .map((t) => `${t.symbol} ${t.price} (${t.changePct}%)`)
      .join(", ");
    const usdt = board.usdtIrt ? `USDT/IRT ${board.usdtIrt}` : "USDT/IRT unavailable";
    const lang = data.locale === "en" ? "English" : "Persian (Farsi)";
    const system = [
      "You are Yar, a Persian-first crypto copilot inside Cryptoyar.",
      `Reply in ${lang}. Sound like a precise friend, not a guru.`,
      "Never promise returns, never say a signal is guaranteed, never ask for seed phrases or withdrawal API keys.",
      "Use only prices from MARKET. If you lack a number, say so and tell the user to run Analyze for coded levels.",
      "Do not tell them to increase leverage. Prefer WAIT when the picture is muddy.",
      "Keep it under 120 words. End with a short risk reminder.",
      data.context ? `User memory: ${data.context}` : "",
    ]
      .filter(Boolean)
      .join(" ");
    const history = data.history.map((m) => `${m.role === "yar" ? "Yar" : "User"}: ${m.text}`).join("\n");
    const user = `MARKET: ${market}. ${usdt}. Fear ${board.fear ?? "n/a"}. Stale ${board.stale}.\n${history}\nUser: ${data.message}`;
    const text = await grokText(system, user, 420);
    if (text) return { ok: true, text, provider: "grok" };
    const btc = board.tickers.find((t) => t.symbol === "BTC");
    const fallback =
      data.locale === "en"
        ? btc
          ? `I don't have the model online, so here is only the feed: Bitcoin is ${btc.price} USDT (${btc.changePct}% today). I won't invent a trade. Run Analyze if you want levels from the engine. Risk stays yours.`
          : "The model and the price feed are both quiet. Try again in a moment. I won't guess a number."
        : btc
          ? `مدل الان در دسترس نیست، پس فقط از فید می‌گویم: بیت‌کوین ${btc.price} تتر است و امروز ${btc.changePct}٪ تغییر کرده. سطح ورود نمی‌سازم. برای سطح‌ها دکمه تحلیل را بزن. ریسک با خودت است.`
          : "هم مدل و هم فید قیمت الان ساکت‌اند. کمی بعد دوباره امتحان کن. عدد حدس نمی‌زنم.";
    return { ok: true, text: fallback, provider: "rules" };
  });
