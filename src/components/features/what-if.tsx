import { useMemo, useState } from "react";
import { CoinFace } from "@/components/coin";
import { IconSparkles } from "@/components/icons";
import { LBankBanner } from "@/components/lbank-banner";
import { Card, Skeleton } from "@/components/ui";
import { cn } from "@/lib/cn";
import { COINS } from "@/lib/coins";
import { formatNumber, formatSignedPct } from "@/lib/format";
import { availablePeriods, WHATIF_PERIODS, whatIf, type PeriodId } from "@/lib/games";
import { useI18n } from "@/lib/i18n";
import { useCandles } from "@/lib/use-board";

/** "What if I had bought" — uses real daily candles only; periods without history are not offered. */
export function WhatIf({ initialSymbol = "BTC", lockSymbol = false }: { initialSymbol?: string; lockSymbol?: boolean }) {
  const { locale, latin } = useI18n();
  const fa = locale !== "en";
  const [symbol, setSymbol] = useState(initialSymbol);
  const [amount, setAmount] = useState("100");
  const [period, setPeriod] = useState<PeriodId | null>(null);
  const q = useCandles(symbol, "1d");
  const real = q.data && !q.data.stale && q.data.source === "binance" ? q.data.candles : [];
  const periods = useMemo(() => availablePeriods(real), [real]);
  const active = period && periods.includes(period) ? period : (periods[0] ?? null);
  const days = WHATIF_PERIODS.find((p) => p.id === active)?.days ?? 0;
  const result = active ? whatIf(real, Number(amount), days) : null;
  const up = (result?.pnl ?? 0) >= 0;

  return (
    <Card className="flex flex-col gap-4">
      <div>
        <p className="eyebrow">{fa ? "ماشین‌حساب «اگر خریده بودم»" : "What-if calculator"}</p>
        <h2 className="section-title mt-0.5">{fa ? "اگر آن موقع خریده بودی، الان چقدر داشتی؟" : "If you had bought back then…"}</h2>
      </div>
      {!lockSymbol ? (
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
          {Object.keys(COINS).slice(0, 10).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={s === symbol}
              onClick={() => setSymbol(s)}
              className={cn(
                "flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium ring-1 ring-inset",
                s === symbol ? "bg-gold-soft ring-gold/60" : "text-muted ring-[var(--border)]",
              )}
            >
              <CoinFace symbol={s} className="size-5" />
              {s}
            </button>
          ))}
        </div>
      ) : null}
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">{fa ? "مبلغ (تتر)" : "Amount (USDT)"}</span>
        <input dir="ltr" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} className="field num text-left" />
      </label>
      {q.isLoading ? (
        <Skeleton className="h-11" />
      ) : periods.length === 0 ? (
        <p className="text-sm text-muted">{fa ? "دادهٔ تاریخی واقعی برای این نماد در دسترس نیست." : "No real price history for this coin right now."}</p>
      ) : (
        <div className="seg">
          {WHATIF_PERIODS.filter((p) => periods.includes(p.id)).map((p) => (
            <button key={p.id} type="button" data-on={p.id === active} onClick={() => setPeriod(p.id)}>
              {fa ? p.fa : p.en}
            </button>
          ))}
        </div>
      )}
      {result ? (
        <div className={cn("card-hero p-5 text-center", up ? "" : "")}>
          <p className="text-sm text-muted">
            {fa ? `${formatNumber(Number(amount), locale, latin, 0)} تتر ${symbol}، ${WHATIF_PERIODS.find((p) => p.id === active)?.fa} پیش` : `${amount} USDT of ${symbol}, ${WHATIF_PERIODS.find((p) => p.id === active)?.en} ago`}
          </p>
          <p className={cn("num mt-2 text-4xl font-extrabold", up ? "text-buy" : "text-sell")}>{formatNumber(result.value, locale, latin, 2)}</p>
          <p className={cn("num mt-1 text-lg font-bold", up ? "text-buy" : "text-sell")}>
            {formatSignedPct(result.pct, locale, latin)} ({up ? "+" : ""}
            {formatNumber(result.pnl, locale, latin, 2)})
          </p>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-base font-bold">
            <IconSparkles className="size-5" />
            {up ? (fa ? "وای! بازار به صبورها جایزه داد 🚀" : "Wow — patience paid off 🚀") : fa ? "این بار صبر کردن برنده بود 😅" : "Waiting won this time 😅"}
          </p>
        </div>
      ) : null}
      {result ? <LBankBanner context="move" compact /> : null}
    </Card>
  );
}
