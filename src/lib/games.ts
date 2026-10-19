/** Pure logic for the engagement features (no React, no storage). */

export const DAY_MS = 24 * 60 * 60 * 1000;

/* ── XP & levels ─────────────────────────────────────────── */

export const XP_REWARD = {
  analysis: 10, // already granted by the store on ADD_ANALYSIS
  lesson: 40, // already granted by the store on LESSON
  checkin: 15, // already granted by the store on CHECKIN
  predict: 5,
  predictWin: 25,
  spin: 0, // wheel prize decides
  referral: 30,
  leagueTrade: 10,
  duel: 20,
} as const;

export const LEVELS = [
  { min: 0, fa: "تازه‌کار", en: "Rookie" },
  { min: 100, fa: "کنجکاو", en: "Curious" },
  { min: 300, fa: "معامله‌گر", en: "Trader" },
  { min: 700, fa: "تحلیلگر", en: "Analyst" },
  { min: 1500, fa: "حرفه‌ای", en: "Pro" },
  { min: 3000, fa: "کوسه", en: "Shark" },
  { min: 6000, fa: "نهنگ", en: "Whale" },
] as const;

export function levelOf(xp: number) {
  const safe = Math.max(0, Math.floor(xp));
  let index = 0;
  for (let i = 0; i < LEVELS.length; i++) if (safe >= LEVELS[i].min) index = i;
  const cur = LEVELS[index];
  const next = LEVELS[index + 1] ?? null;
  const progress = next ? Math.round(((safe - cur.min) / (next.min - cur.min)) * 100) : 100;
  return { index, level: index + 1, name: cur, next, progress, toNext: next ? next.min - safe : 0 };
}

/* ── Daily prediction ────────────────────────────────────── */

export type Prediction = {
  day: string; // Tehran day the pick was made
  symbol: string;
  dir: "up" | "down";
  price: number;
  at: number;
  result?: { price: number; win: boolean; at: number };
};

export function canPredict(list: Prediction[], today: string): boolean {
  return !list.some((p) => p.day === today);
}

/** Resolve once 24h have passed. A flat price counts as a loss (no free wins). */
export function resolvePrediction(p: Prediction, price: number, now: number): Prediction {
  if (p.result || !(price > 0) || now - p.at < DAY_MS) return p;
  const win = p.dir === "up" ? price > p.price : price < p.price;
  return { ...p, result: { price, win, at: now } };
}

/** Consecutive resolved wins counting back from the latest resolved pick. */
export function predictionStreak(list: Prediction[]): number {
  const resolved = list.filter((p) => p.result).sort((a, b) => b.at - a.at);
  let n = 0;
  for (const p of resolved) {
    if (p.result?.win) n++;
    else break;
  }
  return n;
}

export function predictionScore(list: Prediction[]) {
  const resolved = list.filter((p) => p.result);
  const wins = resolved.filter((p) => p.result?.win).length;
  return { played: resolved.length, wins, rate: resolved.length ? Math.round((wins / resolved.length) * 100) : null };
}

/* ── Lucky wheel ─────────────────────────────────────────── */

export type WheelPrize = { id: string; xp: number; badge?: "lucky" ; fa: string; en: string };

/** Real prizes only: XP (synced with the account) and a badge. Credits / Plus can't be granted client-side. */
export const WHEEL_PRIZES: WheelPrize[] = [
  { id: "xp5", xp: 5, fa: "۵ امتیاز", en: "5 XP" },
  { id: "xp10", xp: 10, fa: "۱۰ امتیاز", en: "10 XP" },
  { id: "xp15", xp: 15, fa: "۱۵ امتیاز", en: "15 XP" },
  { id: "xp25", xp: 25, fa: "۲۵ امتیاز", en: "25 XP" },
  { id: "xp5b", xp: 5, fa: "۵ امتیاز", en: "5 XP" },
  { id: "xp50", xp: 50, fa: "۵۰ امتیاز", en: "50 XP" },
  { id: "xp10b", xp: 10, fa: "۱۰ امتیاز", en: "10 XP" },
  { id: "lucky", xp: 20, badge: "lucky", fa: "نشان خوش‌شانس + ۲۰", en: "Lucky badge + 20" },
];

export function canSpin(lastSpinDay: string | null, today: string): boolean {
  return lastSpinDay !== today;
}

/** Map a random number in [0,1) to a prize index (uniform slices). */
export function pickPrize(rand: number): number {
  const r = Math.min(0.999999, Math.max(0, rand));
  return Math.floor(r * WHEEL_PRIZES.length);
}

/* ── What-if calculator ──────────────────────────────────── */

export type Bar = { time: number; close: number }; // time in seconds

export const WHATIF_PERIODS = [
  { id: "1w", days: 7, fa: "۱ هفته", en: "1 week" },
  { id: "1m", days: 30, fa: "۱ ماه", en: "1 month" },
  { id: "3m", days: 90, fa: "۳ ماه", en: "3 months" },
  { id: "1y", days: 365, fa: "۱ سال", en: "1 year" },
] as const;
export type PeriodId = (typeof WHATIF_PERIODS)[number]["id"];

/** Candle close at (or the first one after) `days` before the last candle; null if history is too short. */
export function closeDaysAgo(bars: Bar[], days: number): Bar | null {
  if (bars.length < 2) return null;
  const last = bars[bars.length - 1];
  const target = last.time - days * 86400;
  // Need a candle within one day of the target, never extrapolate.
  if (bars[0].time > target + 86400) return null;
  let best: Bar | null = null;
  for (const b of bars) {
    if (b.time >= target) {
      best = b;
      break;
    }
  }
  return best;
}

export function availablePeriods(bars: Bar[]): PeriodId[] {
  return WHATIF_PERIODS.filter((p) => closeDaysAgo(bars, p.days) != null).map((p) => p.id);
}

export function whatIf(bars: Bar[], amount: number, days: number) {
  const from = closeDaysAgo(bars, days);
  const to = bars[bars.length - 1];
  if (!from || !to || !(amount > 0) || !(from.close > 0)) return null;
  const qty = amount / from.close;
  const value = qty * to.close;
  const pnl = value - amount;
  return { from, to, qty, value, pnl, pct: (pnl / amount) * 100 };
}

/* ── Duel ────────────────────────────────────────────────── */

export type Duel = { code: string; role: "host" | "guest"; start: number; end: number; startEquity: number };

export function makeDuelCode(rand: () => number = Math.random): string {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "D";
  for (let i = 0; i < 5; i++) s += a[Math.floor(rand() * a.length)];
  return s;
}

export function createDuel(code: string, role: Duel["role"], startEquity: number, now: number): Duel {
  return { code, role, start: now, end: now + 7 * DAY_MS, startEquity };
}

export function duelStatus(d: Duel, equity: number, now: number) {
  const pct = d.startEquity > 0 ? ((equity - d.startEquity) / d.startEquity) * 100 : 0;
  const left = Math.max(0, d.end - now);
  return { pct: Math.round(pct * 100) / 100, done: left === 0, daysLeft: Math.ceil(left / DAY_MS) };
}
