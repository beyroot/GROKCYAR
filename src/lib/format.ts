export type Locale = "fa" | "en";

export function localeTag(locale: Locale, latin: boolean): string {
  return locale === "fa" && !latin ? "fa-IR" : "en-US";
}

export function formatNumber(
  n: number,
  locale: Locale,
  latin: boolean,
  digits = 0,
): string {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat(localeTag(locale, latin), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

export function formatPx(n: number, locale: Locale, latin: boolean): string {
  const abs = Math.abs(n);
  const digits = abs >= 1000 ? 2 : abs >= 1 ? 2 : abs >= 0.01 ? 4 : 6;
  return formatNumber(n, locale, latin, digits);
}

export function formatSignedPct(n: number, locale: Locale, latin: boolean): string {
  const sign = n > 0 ? "+" : "";
  return `${sign}${formatNumber(n, locale, latin, 2)}%`;
}

export function formatIrt(toman: number, locale: Locale, latin: boolean): string {
  const n = formatNumber(Math.round(toman), locale, latin, 0);
  return locale === "fa" ? `${n} ت` : `${n} T`;
}

export function formatUsdt(micro: number, locale: Locale, latin: boolean): string {
  return formatNumber(micro / 1_000_000, locale, latin, 2);
}

export function formatCompact(n: number, locale: Locale, latin: boolean): string {
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${formatNumber(n / 1e9, locale, latin, 2)}B`;
  if (abs >= 1e6) return `${formatNumber(n / 1e6, locale, latin, 1)}M`;
  if (abs >= 1e3) return `${formatNumber(n / 1e3, locale, latin, 1)}K`;
  return formatNumber(n, locale, latin, 0);
}

export function formatWhen(ts: number, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR-u-ca-persian" : "en-US", {
    timeZone: "Asia/Tehran",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ts));
}

export function tehranDay(now = Date.now()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(now));
}

export function previousTehranDay(now = Date.now()): string {
  const today = tehranDay(now);
  let t = now - 60 * 60 * 1000;
  while (tehranDay(t) === today) t -= 60 * 60 * 1000;
  return tehranDay(t);
}

export function priceToMicro(price: number): number {
  return Math.round(price * 1_000_000);
}
