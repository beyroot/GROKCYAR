export type Bias = "BUY" | "SELL" | "WAIT";

export type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type Levels = {
  bias: Bias;
  confidence: number;
  entry: number;
  stop: number;
  targets: number[];
  rr: number;
  /** False for WAIT: entry/stop/targets are reference math only and must never be shown to users. */
  actionable: boolean;
  /** For WAIT, the price band to watch (a break out of it is the next thing to look for). */
  watch: { lo: number; hi: number } | null;
  rsi: number | null;
  atr: number | null;
  invalidation: { fa: string; en: string };
  reasons: { fa: string[]; en: string[] };
};

export function rialToToman(rial: number): number {
  return Math.round(rial / 10);
}

export function normalizePhone(raw: string): string | null {
  const fa = "۰۱۲۳۴۵۶۷۸۹";
  const ar = "٠١٢٣٤٥٦٧٨٩";
  let d = raw.trim();
  d = d.replace(/[۰-۹]/g, (c) => String(fa.indexOf(c)));
  d = d.replace(/[٠-٩]/g, (c) => String(ar.indexOf(c)));
  d = d.replace(/[^\d+]/g, "");
  if (d.startsWith("00")) d = `+${d.slice(2)}`;
  if (d.startsWith("+98")) d = d.slice(3);
  else if (d.startsWith("98") && d.length >= 12) d = d.slice(2);
  else if (d.startsWith("+")) return d.length >= 9 && d.length <= 16 ? d : null;
  if (d.startsWith("0")) d = d.slice(1);
  if (!/^\d{10}$/.test(d)) return null;
  return `+98${d}`;
}

export function phoneHash(e164: string): string {
  let h = 5381;
  for (let i = 0; i < e164.length; i++) h = ((h << 5) + h + e164.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, "0");
}

export function ema(values: number[], period: number): number | null {
  if (values.length < period || period <= 0) return null;
  const k = 2 / (period + 1);
  let prev = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < values.length; i++) prev = values[i] * k + prev * (1 - k);
  return prev;
}

export function rsi(values: number[], period = 14): number | null {
  if (values.length < period + 1) return null;
  let gains = 0;
  let losses = 0;
  for (let i = values.length - period; i < values.length; i++) {
    const diff = values[i] - values[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  if (losses === 0) return 100;
  const rs = gains / period / (losses / period);
  return 100 - 100 / (1 + rs);
}

export function atr(candles: Candle[], period = 14): number | null {
  if (candles.length < period + 1) return null;
  let sum = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const c = candles[i];
    const prev = candles[i - 1].close;
    sum += Math.max(c.high - c.low, Math.abs(c.high - prev), Math.abs(c.low - prev));
  }
  return sum / period;
}

export function roundPrice(n: number): number {
  if (!Number.isFinite(n)) return 0;
  const abs = Math.abs(n);
  const digits = abs >= 1000 ? 2 : abs >= 1 ? 4 : abs >= 0.01 ? 6 : 8;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function buildLevels(candles: Candle[]): Levels | null {
  if (candles.length < 30) return null;
  const closes = candles.map((c) => c.close);
  const last = closes[closes.length - 1];
  if (!Number.isFinite(last) || last <= 0) return null;
  const ema20 = ema(closes, 20);
  const ema50 = closes.length >= 50 ? ema(closes, 50) : null;
  const rsi14 = rsi(closes, 14);
  const atr14 = atr(candles, 14);
  if (ema20 == null || rsi14 == null || atr14 == null || atr14 <= 0) return null;

  const up = last > ema20 && (ema50 == null || ema20 >= ema50);
  const down = last < ema20 && (ema50 == null || ema20 <= ema50);
  let bias: Bias = "WAIT";
  let confidence = 44;
  const fa: string[] = [];
  const en: string[] = [];

  if (rsi14 < 32 && up) {
    bias = "BUY";
    confidence = 66;
    fa.push("RSI در ناحیهٔ اشباع فروش است و قیمت هنوز بالای میانگین کوتاه‌مدت مانده.");
    en.push("RSI is washed out and price still holds the short average.");
  } else if (rsi14 > 72 && down) {
    bias = "SELL";
    confidence = 64;
    fa.push("RSI در ناحیهٔ اشباع خرید است و میانگین کوتاه‌مدت رو به پایین است.");
    en.push("RSI is hot and the short average slopes down.");
  } else if (rsi14 >= 45 && rsi14 <= 55) {
    bias = "WAIT";
    confidence = 40;
    fa.push("مومنتوم در میانهٔ بازه است و جهت روشنی ندارد.");
    en.push("Momentum sits mid-range with no clear direction.");
  } else if (up && rsi14 < 64) {
    bias = "BUY";
    confidence = 57;
    fa.push("قیمت بالای میانگین ۲۰ است؛ اعتماد متوسط.");
    en.push("Price is above the 20-period average, with modest confidence.");
  } else if (down && rsi14 > 38) {
    bias = "SELL";
    confidence = 55;
    fa.push("قیمت زیر میانگین ۲۰ مانده و فشار فروش هنوز هست.");
    en.push("Price is under the 20-period average and sellers are still there.");
  } else {
    bias = "WAIT";
    confidence = 38;
    fa.push("نشانه‌ها هم‌جهت نیستند. صبر بهتر از ورود عجولانه است.");
    en.push("The signs disagree. Waiting beats a rushed entry.");
  }

  const stopDist = atr14 * (bias === "WAIT" ? 1 : 1.6);
  const targetDist = stopDist * (bias === "WAIT" ? 1 : 2);
  let entry = roundPrice(last);
  let stop = roundPrice(bias === "SELL" ? last + stopDist : last - stopDist);
  const tp1 = roundPrice(bias === "SELL" ? last - targetDist : last + targetDist);
  const tp2 = roundPrice(bias === "SELL" ? last - targetDist * 1.6 : last + targetDist * 1.6);
  const risk = Math.abs(entry - stop);
  const reward = Math.abs(tp1 - entry);
  let rr = risk > 0 ? Math.round((reward / risk) * 100) / 100 : 0;

  if (bias !== "WAIT" && rr < 1.5) {
    bias = "WAIT";
    confidence = Math.min(confidence, 44);
    stop = roundPrice(last - atr14);
    rr = 1;
    fa.push("نسبت پاداش به ریسک زیر ۱٫۵ بود، برای همین سناریو به «صبر» برگشت.");
    en.push("Reward-to-risk was under 1.5, so the call fell back to wait.");
  }

  confidence = Math.max(30, Math.min(84, Math.round(confidence)));
  const bandLo = roundPrice(last - atr14);
  const bandHi = roundPrice(last + atr14);
  const invalidation = {
    fa:
      bias === "BUY"
        ? `اگر کندل زیر ${stop} ببندد، این سناریو باطل است.`
        : bias === "SELL"
          ? `اگر کندل بالای ${stop} ببندد، این سناریو باطل است.`
          : `تا وقتی قیمت بین ${bandLo} و ${bandHi} بماند، ورود تازه توجیه ندارد.`,
    en:
      bias === "BUY"
        ? `This idea is invalid if a candle closes below ${stop}.`
        : bias === "SELL"
          ? `This idea is invalid if a candle closes above ${stop}.`
          : `No fresh entry while price stays between ${bandLo} and ${bandHi}.`,
  };

  return {
    bias,
    confidence,
    entry,
    stop,
    targets: [tp1, tp2],
    rr,
    actionable: bias !== "WAIT",
    watch: bias === "WAIT" ? { lo: bandLo, hi: bandHi } : null,
    rsi: Math.round(rsi14 * 10) / 10,
    atr: roundPrice(atr14),
    invalidation,
    reasons: { fa, en },
  };
}

export function quickBias(changePct: number): {
  bias: Bias;
  confidence: number;
  fa: string;
  en: string;
} {
  if (changePct >= 5) {
    return {
      bias: "WAIT",
      confidence: 56,
      fa: "رشد امروز تند است؛ دنبال کردنش معمولاً دیر است.",
      en: "Today's rally is fast. Chasing it is usually late.",
    };
  }
  if (changePct <= -5) {
    return {
      bias: "WAIT",
      confidence: 58,
      fa: "افت تند است. اول ثبات را ببین، بعد تصمیم بگیر.",
      en: "The drop is sharp. Let it stabilize before you decide.",
    };
  }
  if (changePct > 1.2) {
    return {
      bias: "BUY",
      confidence: 52,
      fa: "حرکت مثبت ملایم؛ فقط اگر حد ضرر منطقی جا شود بررسی‌اش کن.",
      en: "Mild strength. Only look if a stop actually fits.",
    };
  }
  if (changePct < -1.2) {
    return {
      bias: "SELL",
      confidence: 50,
      fa: "ضعف کوتاه‌مدت دیده می‌شود. برای خرید عجله نکن.",
      en: "Short-term weakness. Don't rush a buy.",
    };
  }
  return {
    bias: "WAIT",
    confidence: 44,
    fa: "بازار این نماد ساکت است و جهت شفافی ندارد.",
    en: "This market is quiet and has no clear direction.",
  };
}

export type LedgerEntry = {
  id: string;
  delta: number;
  balanceAfter: number;
  reason: string;
  idempotencyKey: string;
  at: number;
};

export function applyCredit(input: {
  balance: number;
  entries: LedgerEntry[];
  delta: number;
  reason: string;
  idempotencyKey: string;
  now?: number;
  id?: string;
}):
  | { ok: true; balance: number; entries: LedgerEntry[]; applied: boolean }
  | { ok: false; code: "INSUFFICIENT_CREDITS" } {
  if (input.entries.some((e) => e.idempotencyKey === input.idempotencyKey)) {
    return { ok: true, balance: input.balance, entries: input.entries, applied: false };
  }
  if (input.balance + input.delta < 0) return { ok: false, code: "INSUFFICIENT_CREDITS" };
  const balanceAfter = input.balance + input.delta;
  const entry: LedgerEntry = {
    id: input.id ?? `led_${input.idempotencyKey}`,
    delta: input.delta,
    balanceAfter,
    reason: input.reason,
    idempotencyKey: input.idempotencyKey,
    at: input.now ?? 0,
  };
  return { ok: true, balance: balanceAfter, entries: [...input.entries, entry], applied: true };
}

export type StoredSignal = {
  symbol: string;
  bias: Bias;
  entry: number;
  stop: number;
  targets: number[];
};

export type SignalOutcome = "win" | "loss" | "open" | "skipped";

export function evaluateSignal(
  signal: StoredSignal,
  price: number,
): { outcome: SignalOutcome; r: number | null } {
  if (signal.bias === "WAIT") return { outcome: "skipped", r: null };
  const risk = Math.abs(signal.entry - signal.stop);
  if (!(risk > 0) || !(price > 0)) return { outcome: "open", r: null };
  const favorable =
    signal.bias === "BUY" ? price - signal.entry : signal.entry - price;
  const r = Math.round((favorable / risk) * 100) / 100;
  const hitStop = signal.bias === "BUY" ? price <= signal.stop : price >= signal.stop;
  const hitTarget =
    signal.bias === "BUY" ? price >= signal.targets[0] : price <= signal.targets[0];
  if (hitStop) return { outcome: "loss", r: -1 };
  if (hitTarget) return { outcome: "win", r };
  return { outcome: "open", r };
}

export function trackStats(
  rows: { outcome: SignalOutcome; r: number | null }[],
): { closed: number; winRate: number | null; avgR: number | null; maxDd: number } {
  const closed = rows.filter((r) => r.outcome === "win" || r.outcome === "loss");
  const wins = closed.filter((r) => r.outcome === "win").length;
  const winRate = closed.length ? Math.round((wins / closed.length) * 100) : null;
  const rs = closed.map((r) => r.r).filter((n): n is number => n != null);
  const avgR = rs.length ? Math.round((rs.reduce((a, b) => a + b, 0) / rs.length) * 100) / 100 : null;
  let peak = 0;
  let eq = 0;
  let maxDd = 0;
  for (const row of closed) {
    eq += row.r ?? 0;
    peak = Math.max(peak, eq);
    maxDd = Math.min(maxDd, eq - peak);
  }
  return { closed: closed.length, winRate, avgR, maxDd: Math.round(maxDd * 100) / 100 };
}

export function openSpot(input: {
  cashMicro: number;
  spendMicro: number;
  priceMicro: number;
}):
  | { ok: true; cashMicro: number; qtyMicro: number; feeMicro: number; costMicro: number }
  | { ok: false; code: "INSUFFICIENT" | "PRICE" } {
  if (input.priceMicro <= 0 || input.spendMicro <= 0) return { ok: false, code: "PRICE" };
  if (input.cashMicro < input.spendMicro) return { ok: false, code: "INSUFFICIENT" };
  const feeMicro = Math.floor((input.spendMicro * 10) / 10_000);
  const net = input.spendMicro - feeMicro;
  const qtyMicro = Number((BigInt(net) * 1_000_000n) / BigInt(input.priceMicro));
  if (qtyMicro <= 0) return { ok: false, code: "PRICE" };
  return {
    ok: true,
    cashMicro: input.cashMicro - input.spendMicro,
    qtyMicro,
    feeMicro,
    costMicro: input.spendMicro,
  };
}

export function closeSpot(input: {
  cashMicro: number;
  qtyMicro: number;
  priceMicro: number;
  costMicro: number;
}):
  | { ok: true; cashMicro: number; feeMicro: number; pnlMicro: number; proceedsMicro: number }
  | { ok: false; code: "PRICE" } {
  if (input.priceMicro <= 0 || input.qtyMicro <= 0) return { ok: false, code: "PRICE" };
  const gross = Number((BigInt(input.qtyMicro) * BigInt(input.priceMicro)) / 1_000_000n);
  const feeMicro = Math.floor((gross * 10) / 10_000);
  const proceedsMicro = gross - feeMicro;
  return {
    ok: true,
    cashMicro: input.cashMicro + proceedsMicro,
    feeMicro,
    pnlMicro: proceedsMicro - input.costMicro,
    proceedsMicro,
  };
}

export function channelFresh(checkedAt: number | null, now: number): boolean {
  if (!checkedAt) return false;
  return now - checkedAt < 24 * 60 * 60 * 1000;
}

export type MistakeFlag = "overtrade" | "revenge" | "risk";

export function mistakeFlags(
  trades: { at: number; pnlMicro: number }[],
  now: number,
  equityMicro: number,
): MistakeFlag[] {
  const dayAgo = now - 24 * 60 * 60 * 1000;
  const today = trades.filter((t) => t.at >= dayAgo);
  const flags: MistakeFlag[] = [];
  if (today.length >= 6) flags.push("overtrade");
  const last3 = trades.slice(-3);
  if (last3.length === 3 && last3.every((t) => t.pnlMicro < 0)) flags.push("revenge");
  const dayPnl = today.reduce((sum, t) => sum + t.pnlMicro, 0);
  if (equityMicro > 0 && dayPnl < 0 && Math.abs(dayPnl) > equityMicro * 0.05) flags.push("risk");
  return flags;
}

export function moodKey(
  value: number | null,
): "unknown" | "extremeFear" | "fear" | "neutral" | "greed" | "extremeGreed" {
  if (value == null) return "unknown";
  if (value < 25) return "extremeFear";
  if (value < 45) return "fear";
  if (value <= 55) return "neutral";
  if (value < 75) return "greed";
  return "extremeGreed";
}

export function synthCandles(price: number, n: number, seed: number, stepSec: number, nowSec: number): Candle[] {
  let p = price * 0.98;
  let s = seed || 1;
  const out: Candle[] = [];
  for (let i = n - 1; i >= 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const drift = ((s % 1000) / 1000 - 0.48) * price * 0.012;
    const open = p;
    const close = Math.max(price * 0.4, p + drift);
    const high = Math.max(open, close) * (1 + ((s >>> 8) % 40) / 10_000);
    const low = Math.min(open, close) * (1 - ((s >>> 16) % 40) / 10_000);
    out.push({
      time: nowSec - i * stepSec,
      open: roundPrice(open),
      high: roundPrice(high),
      low: roundPrice(low),
      close: roundPrice(close),
    });
    p = close;
  }
  const last = out[out.length - 1];
  if (last) {
    last.close = roundPrice(price);
    last.high = roundPrice(Math.max(last.high, price));
    last.low = roundPrice(Math.min(last.low, price));
  }
  return out;
}

/** Persian note shown instead of entry/stop/targets on a WAIT signal. */
export const WAIT_NOTE_FA = "فعلاً نقطه ورود مناسبی نیست؛ منتظر سیگنال بعدی بمان.";
export const WAIT_NOTE_EN = "No good entry right now; wait for the next signal.";

/**
 * The trade levels a user may see. WAIT signals have none: returns null so
 * no entry, stop loss or target is ever rendered or shared for them.
 */
export function tradeLevels(signal: {
  bias: Bias;
  entry?: number | null;
  stop?: number | null;
  targets?: number[] | null;
}): { entry: number; stop: number; targets: number[] } | null {
  if (signal.bias === "WAIT") return null;
  if (signal.entry == null || signal.stop == null || !signal.targets?.length) return null;
  return { entry: signal.entry, stop: signal.stop, targets: signal.targets };
}
