import { HuntCard } from "@/components/views/hunt";
import { PredictionCard } from "@/components/features/prediction-card";
import { LBankBanner } from "@/components/lbank-banner";
import { CoinFace, LiveNum } from "@/components/coin";
import { IconCalculator, IconGift, IconAnalysis, IconChartUp, IconDiamond, IconEducation, IconFileText, IconLock, IconMarket, IconSparkles, IconTrophy } from "@/components/icons";
import { coinOf } from "@/lib/coins";
import { evaluateSignal, moodKey, quickBias, trackStats } from "@/lib/engine";
import { formatIrt, formatNumber, formatPx, formatSignedPct, previousTehranDay, tehranDay } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { allows } from "@/lib/plans";
import { useApp } from "@/lib/store";
import { useBoard } from "@/lib/use-board";
import { useNav } from "@/components/nav";
import { Button, Card, SignalCard, Skeleton } from "@/components/ui";
import { cn } from "@/lib/cn";

export function Home() {
  const { t, locale, latin } = useI18n();
  const { state, dispatch } = useApp();
  const { push, tab } = useNav();
  const board = useBoard();
  const tickers = board.data?.tickers ?? [];
  const fear = board.data?.fear ?? null;
  const mood = t.mood[moodKey(fear)];
  const ranked = [...tickers].sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct)).slice(0, 5);
  const rows = state.analyses
    .filter((a) => a.locked)
    .map((a) => {
      const price = tickers.find((tk) => tk.symbol === a.symbol)?.price ?? null;
      const ev = price == null ? { outcome: "open" as const, r: null } : evaluateSignal(a, price);
      return ev;
    });
  const stats = trackStats(rows);
  const day = tehranDay();
  const checked = state.lastCheckin === day;
  const level = Math.floor(state.xp / 100) + 1;
  const into = state.xp % 100;

  return (
    <div className="flex flex-col gap-5 md:gap-6">
      <div>
        <h1 className="display">{t.hello}</h1>
        <p className="mt-2 flex items-center gap-2 text-base text-muted">
          {board.data && !board.data.stale ? <span className="live-dot" /> : null}
          {mood}
        </p>
      </div>

      {tickers[0] ? (
        <button
          type="button"
          onClick={() => push({ name: "symbol", symbol: tickers[0].symbol })}
          className="cy-in card-hero block w-full p-5 text-start md:p-7"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2.5">
              <CoinFace symbol={tickers[0].symbol} className="size-10" />
              <span>
                <span className="block text-sm font-semibold">{locale === "fa" ? coinOf(tickers[0].symbol).nameFa : tickers[0].symbol}</span>
                <span className="num block text-xs text-muted">{tickers[0].symbol}/USDT</span>
              </span>
            </span>
            <span className={cn("num rounded-full px-3 py-1 text-sm font-bold", tickers[0].changePct >= 0 ? "bg-buy/15 text-buy" : "bg-sell/15 text-sell")}>
              {formatSignedPct(tickers[0].changePct, locale, latin)}
            </span>
          </div>
          <LiveNum value={tickers[0].price} className="mt-5 block text-[2.5rem] font-extrabold leading-none md:text-5xl">
            {formatPx(tickers[0].price, locale, latin)}
          </LiveNum>
          {tickers[0].high > tickers[0].low ? (
            <div className="mt-5">
              <div className="relative h-2 rounded-full bg-bg-2 ring-1 ring-inset ring-[var(--border)]">
                <span
                  className="absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-gold ring-4 ring-gold/25"
                  style={{
                    insetInlineStart: `calc(${Math.max(0, Math.min(100, ((tickers[0].price - tickers[0].low) / (tickers[0].high - tickers[0].low)) * 100))}% - 7px)`,
                  }}
                />
              </div>
              <div className="num mt-2 flex justify-between text-xs text-muted">
                <span>{formatPx(tickers[0].low, locale, latin)}</span>
                <span>{formatPx(tickers[0].high, locale, latin)}</span>
              </div>
            </div>
          ) : null}
          <p className="mt-2 text-xs text-muted">{t.guide}</p>
        </button>
      ) : null}

      {/* Below the hero card; dismissible with 24h cooldown. */}
      <LBankBanner context="home" />

      <HuntCard />

      <div className="grid grid-cols-4 gap-2 md:grid-cols-8">
        {(
          [
            { label: t.nav.market, icon: IconMarket, go: () => tab("market"), lock: false },
            { label: t.nav.yar, icon: IconAnalysis, go: () => tab("yar"), lock: false },
            { label: t.nav.league, icon: IconTrophy, go: () => (allows(state.plan, "league") ? tab("league") : push({ name: "plans" })), lock: !allows(state.plan, "league") },
            { label: t.me.academy, icon: IconEducation, go: () => push({ name: "academy" }), lock: false },
            { label: t.me.journal, icon: IconFileText, go: () => (allows(state.plan, "journal") ? push({ name: "journal" }) : push({ name: "plans" })), lock: !allows(state.plan, "journal") },
            { label: t.me.plans, icon: IconDiamond, go: () => push({ name: "plans" }), lock: false },
            { label: locale === "en" ? "What if?" : "اگر خریده بودم", icon: IconCalculator, go: () => push({ name: "whatif" }), lock: false },
            { label: locale === "en" ? "Daily wheel" : "گردونه", icon: IconGift, go: () => push({ name: "wheel" }), lock: false },
          ] as const
        ).map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.go}
            className="glass-card relative flex min-h-[6rem] flex-col items-center justify-center gap-2 px-1 text-center text-xs font-semibold leading-tight"
          >
            <span className="icon-chip">
              <item.icon className="size-6" />
            </span>
            <span>{item.label}</span>
            {item.lock ? (
              <span className="absolute top-2 end-2 inline-flex items-center gap-0.5 rounded-full bg-gold px-1.5 py-0.5 text-[10px] font-bold text-ink">
                <IconLock className="size-3" />
                {t.plans.plus}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <Card className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center justify-between text-xs text-muted">
            <span>
              {t.level} {level}
            </span>
            <span className="num">
              {t.xp} {state.xp}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-bg-2 ring-1 ring-inset ring-[var(--border)]" role="progressbar" aria-valuenow={into} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-gradient-to-l from-gold to-gold-2" style={{ width: `${into}%` }} />
          </div>
        </div>
        <div className="text-center">
          <p className="num text-2xl font-extrabold text-gold">{state.streak}</p>
          <p className="text-xs text-muted">{t.streak}</p>
        </div>
        <Button
          variant="surface"
          className="px-3"
          disabled={checked}
          onClick={() => dispatch({ type: "CHECKIN", day, yesterday: previousTehranDay() })}
        >
          {checked ? t.checked : t.checkin}
        </Button>
      </Card>

      <PredictionCard />

      {board.isLoading ? (
        <div className="flex gap-2 overflow-hidden">
          <Skeleton className="h-24 w-36" />
          <Skeleton className="h-24 w-36" />
          <Skeleton className="h-24 w-36" />
        </div>
      ) : board.isError ? (
        <Card>
          <p className="text-sm">{t.offline}</p>
          <Button className="mt-3" onClick={() => void board.refetch()}>
            {t.retry}
          </Button>
        </Card>
      ) : (
        <div className="no-scrollbar -mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
          {tickers.slice(0, 6).map((tk) => (
            <button
              key={tk.symbol}
              type="button"
              onClick={() => push({ name: "symbol", symbol: tk.symbol })}
              className="min-w-36 snap-start glass-card px-3.5 py-3.5 text-start"
            >
              <span className="flex items-center gap-2">
                <CoinFace symbol={tk.symbol} />
                <span className="num text-sm font-bold">{tk.symbol}</span>
              </span>
              <LiveNum value={tk.price} className="mt-2 block text-lg font-bold">
                {formatPx(tk.price, locale, latin)}
              </LiveNum>
              <p className={cn("num text-xs font-semibold", tk.changePct >= 0 ? "text-buy" : "text-sell")}>
                {formatSignedPct(tk.changePct, locale, latin)}
              </p>
            </button>
          ))}
          {board.data?.usdtIrt ? (
            <button
              type="button"
              onClick={() => tab("market")}
              className="min-w-36 glass-card px-3 py-3 text-start"
            >
              <p className="text-xs text-muted">{t.market.usdt}</p>
              <p className="num mt-1 text-base font-semibold">{formatIrt(board.data.usdtIrt, locale, latin)}</p>
              <p className="text-xs text-muted">{board.data.stale ? t.stale : t.live}</p>
            </button>
          ) : null}
        </div>
      )}

      {board.data?.xauUsd || board.data?.brent != null ? (
        <div className="grid grid-cols-2 gap-2">
          {board.data?.xauUsd ? (
            <button type="button" onClick={() => tab("market")} className="glass-card px-3 py-3 text-start">
              <p className="text-xs text-muted">{t.market.xau}</p>
              <p className="num mt-1 text-base font-semibold">{formatNumber(board.data.xauUsd, locale, latin, 0)}</p>
            </button>
          ) : null}
          {board.data?.brent != null ? (
            <button type="button" onClick={() => tab("market")} className="glass-card px-3 py-3 text-start">
              <p className="text-xs text-muted">{t.market.oil}</p>
              <p className="num mt-1 text-base font-semibold">{formatNumber(board.data.brent, locale, latin, 2)}</p>
            </button>
          ) : null}
        </div>
      ) : null}

      <div>
        <div className="mb-2 flex items-end justify-between gap-3">
          <h2 className="section-title">{t.watch}</h2>
        </div>
        <p className="mb-3 text-sm text-muted">{t.watchHint}</p>
        <div className="grid gap-2.5 md:grid-cols-2">
          {ranked.map((tk) => {
            const q = quickBias(tk.changePct);
            return (
              <button
                key={tk.symbol}
                type="button"
                onClick={() => push({ name: "symbol", symbol: tk.symbol })}
                className="text-start"
              >
                <SignalCard
                  symbol={tk.symbol}
                  bias={q.bias}
                  confidence={q.confidence}
                  note={locale === "en" ? q.en : q.fa}
                />
              </button>
            );
          })}
        </div>
      </div>

      <button type="button" onClick={() => push({ name: "track" })} className="text-start">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="section-title flex items-center gap-2"><IconChartUp className="size-5" />{t.track}</h2>
            <span className="text-xs text-muted">{board.data?.stale ? t.stale : t.live}</span>
          </div>
          <p className="mt-1 text-sm font-medium text-gold">{t.trackHonest}</p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div>
              <dt className="text-xs text-muted">{t.winRate}</dt>
              <dd className="num text-xl font-extrabold">{stats.winRate == null ? "—" : `${stats.winRate}%`}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{t.avgR}</dt>
              <dd className="num text-xl font-extrabold">{stats.avgR ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{t.dd}</dt>
              <dd className="num text-xl font-extrabold">{stats.maxDd}</dd>
            </div>
          </dl>
        </Card>
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        <Button onClick={() => tab("yar")}>
          <IconSparkles className="size-5" />
          {t.analyze}
        </Button>
        <Button variant="ghost" onClick={() => tab("league")}>
          {t.paperCta}
        </Button>
      </div>
    </div>
  );
}
