import { WhatIf } from "@/components/features/what-if";
import { LBankBanner } from "@/components/lbank-banner";
import { IconSearch } from "@/components/icons";
import { useMemo, useState } from "react";
import { CandleChart } from "@/components/chart";
import { CoinFace, DayRange, LiveNum } from "@/components/coin";
import { coinOf } from "@/lib/coins";
import { useNav } from "@/components/nav";
import { BiasWord, Button, Card, EmptyState, PageHead } from "@/components/ui";
import { cn } from "@/lib/cn";
import { quickBias } from "@/lib/engine";
import { formatCompact, formatIrt, formatNumber, formatPx, formatSignedPct } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import { useBoard, useCandles } from "@/lib/use-board";
import type { Ticker } from "@/lib/market-types";

export function Market() {
  const { t, locale, latin } = useI18n();
  const { push } = useNav();
  const board = useBoard();
  const [seg, setSeg] = useState<"crypto" | "toman" | "goods">("crypto");
  const [sort, setSort] = useState<"move" | "vol" | "az">("move");
  const [q, setQ] = useState("");
  const tickers = useMemo(() => {
    const rows = (board.data?.tickers ?? []).filter((tk) => {
      const coin = coinOf(tk.symbol);
      const needle = q.trim().toLowerCase();
      if (!needle) return true;
      return (
        tk.symbol.toLowerCase().includes(needle) ||
        coin.name.toLowerCase().includes(needle) ||
        coin.nameFa.includes(q.trim())
      );
    });
    const next = [...rows];
    if (sort === "vol") next.sort((a, b) => b.volumeQuote - a.volumeQuote);
    else if (sort === "az") next.sort((a, b) => a.symbol.localeCompare(b.symbol));
    else next.sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct));
    return next;
  }, [board.data?.tickers, q, sort]);

  return (
    <div>
      <PageHead
        title={t.market.title}
        extra={
          <span className="flex items-center gap-1.5 text-xs text-muted">
            {board.data?.stale ? null : <span className="live-dot" />}
            {board.data?.stale ? t.stale : t.live}
          </span>
        }
      />
      <div className="seg mb-3">
        {(["crypto", "toman", "goods"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setSeg(id)}
            className="text-sm"
            data-on={seg === id}
          >
            {t.market[id]}
          </button>
        ))}
      </div>
      {seg !== "goods" ? (
        <>
          <label className="relative mb-3 block">
            <span className="sr-only">{t.market.search}</span>
            <IconSearch className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-5 text-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.market.search}
              className="field ps-11"
            />
          </label>
          <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
            {(
              [
                ["move", t.market.movers],
                ["vol", t.market.byVol],
                ["az", t.market.byName],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSort(id)}
                aria-pressed={sort === id}
                className={cn(
                  "min-h-10 shrink-0 rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors",
                  sort === id ? "bg-gold-soft text-fg ring-gold/60" : "text-muted ring-[var(--border)] hover:text-fg",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          {tickers.length > 0 ? (
            <div className="mb-4 grid grid-cols-4 gap-1.5 sm:grid-cols-6">
              {tickers.slice(0, 12).map((tk) => (
                <button
                  key={tk.symbol}
                  type="button"
                  onClick={() => push({ name: "symbol", symbol: tk.symbol })}
                  className="flex h-14 flex-col items-center justify-center rounded-[var(--r-sm)] px-0.5 text-fg ring-1 ring-inset transition-transform active:scale-95"
                  style={{
                    background:
                      tk.changePct >= 0
                        ? `color-mix(in srgb, var(--buy) ${Math.min(40, 12 + Math.abs(tk.changePct) * 4)}%, var(--surface))`
                        : `color-mix(in srgb, var(--sell) ${Math.min(40, 12 + Math.abs(tk.changePct) * 4)}%, var(--surface))`,
                    ["--tw-ring-color" as string]:
                      tk.changePct >= 0 ? "color-mix(in srgb, var(--buy) 35%, transparent)" : "color-mix(in srgb, var(--sell) 35%, transparent)",
                  }}
                >
                  <span className="num text-xs font-bold">{tk.symbol.slice(0, 4)}</span>
                  <span className="num text-[11px] opacity-90">{formatSignedPct(tk.changePct, locale, latin)}</span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      ) : null}
      {board.data && board.data.hidden > 0 && seg !== "goods" ? (
        <button
          type="button"
          onClick={() => push({ name: "plans" })}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-[var(--r-md)] border border-dashed border-gold/45 bg-gold-soft px-3 py-3 text-sm font-semibold text-fg transition-colors hover:border-gold"
        >
          +{board.data.hidden} {t.market.more}
        </button>
      ) : null}
      {board.isError ? (
        <Button onClick={() => void board.refetch()}>{t.retry}</Button>
      ) : seg === "goods" ? (
        <div className="flex flex-col gap-2">
          <Goods
            label={t.market.usdt}
            value={board.data?.usdtIrt != null ? formatIrt(board.data.usdtIrt, locale, latin) : "—"}
            note={t.market.premium}
          />
          <Goods
            label={t.market.gold}
            value={board.data?.gold18Irt != null ? formatIrt(board.data.gold18Irt, locale, latin) : "—"}
            note={t.market.gram}
          />
          <Goods
            label={t.market.coin}
            value={board.data?.coinIrt != null ? formatIrt(board.data.coinIrt, locale, latin) : "—"}
            note={board.data?.xauUsd ? `XAU ${formatNumber(board.data.xauUsd, locale, latin, 0)}` : t.stale}
          />
          <Goods
            label={t.market.oil}
            value={board.data?.brent != null ? formatNumber(board.data.brent, locale, latin, 2) : "—"}
            note={t.market.oilNote}
          />
          {board.data && board.data.usdtIrt == null ? <p className="text-xs text-muted">{t.market.irtDelay}</p> : null}
          <Card className="flex items-center gap-3">
            <FearRing value={board.data?.fear ?? null} />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted">{t.market.fear}</p>
              <p className="num text-3xl font-extrabold text-gold">{board.data?.fear ?? "—"}</p>
            </div>
          </Card>
        </div>
      ) : tickers.length === 0 ? (
        <EmptyState title={t.market.empty} />
      ) : (
        <ul className="group-list">
          {tickers.map((tk) => (
            <TapeRow
              key={tk.symbol}
              tk={tk}
              toman={seg === "toman"}
              locale={locale}
              latin={latin}
              onOpen={() => push({ name: "symbol", symbol: tk.symbol })}
            />
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-muted">
        {t.sources}: {(board.data?.sources ?? []).join(" · ") || "—"}
      </p>
    </div>
  );
}

function TapeRow({
  tk,
  toman,
  locale,
  latin,
  onOpen,
}: {
  tk: Ticker;
  toman: boolean;
  locale: "fa" | "en";
  latin: boolean;
  onOpen: () => void;
}) {
  const up = tk.changePct >= 0;
  const coin = coinOf(tk.symbol);
  return (
    <li className="group-row">
      <button type="button" onClick={onOpen} className="flex min-h-[4.5rem] w-full items-center gap-3 px-4 py-3 text-start transition-colors hover:bg-surface-2">
        <CoinFace symbol={tk.symbol} />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="num font-bold">{tk.symbol}</p>
            <LiveNum value={tk.price} className="font-bold">
              {toman && tk.irt != null ? formatIrt(tk.irt, locale, latin) : formatPx(tk.price, locale, latin)}
            </LiveNum>
          </div>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <p className="truncate text-xs text-muted">{locale === "fa" ? coin.nameFa : coin.name}</p>
            <span className={cn("num rounded-md px-1.5 py-0.5 text-xs font-semibold", up ? "bg-buy/12 text-buy" : "bg-sell/12 text-sell")}>{formatSignedPct(tk.changePct, locale, latin)}</span>
          </div>
          <DayRange low={tk.low} high={tk.high} price={tk.price} />
        </div>
      </button>
    </li>
  );
}

function FearRing({ value }: { value: number | null }) {
  const v = value ?? 0;
  const r = 26;
  const c = 2 * Math.PI * r;
  const dash = (Math.min(100, Math.max(0, v)) / 100) * c;
  return (
    <svg viewBox="0 0 72 72" className="size-16 shrink-0 text-fg" aria-hidden="true">
      <circle cx="36" cy="36" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="6" />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="var(--gold)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
        transform="rotate(-90 36 36)"
      />
      <text x="36" y="41" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">
        {value ?? "—"}
      </text>
    </svg>
  );
}

function Goods({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <Card className="cy-in">
      <p className="text-sm text-muted">{label}</p>
      <p className="num mt-1 text-2xl font-semibold">{value}</p>
      <p className="text-xs text-muted">{note}</p>
    </Card>
  );
}

export function SymbolView({ symbol }: { symbol: string }) {
  const { t, locale, latin } = useI18n();
  const { pop, tab } = useNav();
  const { state, dispatch } = useApp();
  const board = useBoard();
  const [tf, setTf] = useState<"15m" | "1h" | "4h" | "1d">("1h");
  const candles = useCandles(symbol, tf);
  const tk = board.data?.tickers.find((row) => row.symbol === symbol);
  const q = quickBias(tk?.changePct ?? 0);
  const [op, setOp] = useState<"above" | "below">("above");
  const [price, setPrice] = useState("");
  const watched = state.watchlist.includes(symbol);
  const coin = coinOf(symbol);

  return (
    <div>
      <PageHead title={symbol} onBack={pop} />
      <div className="mb-3 flex items-center gap-3">
        <CoinFace symbol={symbol} className="size-12" />
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted">{locale === "fa" ? coin.nameFa : coin.name}</p>
          <LiveNum value={tk?.price ?? 0} className="text-[2.4rem] font-semibold leading-none">
            {tk ? formatPx(tk.price, locale, latin) : "—"}
          </LiveNum>
          {tk ? (
            <p className={cn("num text-sm", tk.changePct >= 0 ? "text-buy" : "text-sell")}>
              {formatSignedPct(tk.changePct, locale, latin)}
            </p>
          ) : null}
        </div>
        <BiasWord bias={q.bias} />
      </div>
      {tk?.irt != null ? (
        <p className="mb-3 text-sm text-muted">
          {formatIrt(tk.irt, locale, latin)}
          {tk.premiumPct != null ? ` · ${t.market.premium} ${formatSignedPct(tk.premiumPct, locale, latin)}` : ""}
        </p>
      ) : null}
      {tk ? (
        <div className="mb-3">
          <div className="mb-1 flex justify-between text-[11px] text-muted">
            <span>
              {t.market.low} {formatPx(tk.low, locale, latin)}
            </span>
            <span>{t.market.range}</span>
            <span>
              {t.market.high} {formatPx(tk.high, locale, latin)}
            </span>
          </div>
          <DayRange low={tk.low} high={tk.high} price={tk.price} />
        </div>
      ) : null}
      <div className="seg mb-3" dir="ltr">
        {(["15m", "1h", "4h", "1d"] as const).map((id) => (
          <button key={id} type="button" data-on={tf === id} onClick={() => setTf(id)}>
            {id}
          </button>
        ))}
      </div>
      <Card className="mb-3 overflow-hidden p-2">
        {candles.isLoading ? <div className="h-72 animate-pulse rounded-xl bg-surface-2" /> : <CandleChart candles={candles.data?.candles ?? []} />}
        {candles.data?.stale ? <p className="px-2 pb-2 text-xs text-wait">{t.stale}</p> : null}
      </Card>
      {tk ? (
        <dl className="mb-3 grid grid-cols-3 gap-2 text-center text-sm">
          <Card className="p-3">
            <dt className="text-xs text-muted">{t.market.high}</dt>
            <dd className="num">{formatPx(tk.high, locale, latin)}</dd>
          </Card>
          <Card className="p-3">
            <dt className="text-xs text-muted">{t.market.low}</dt>
            <dd className="num">{formatPx(tk.low, locale, latin)}</dd>
          </Card>
          <Card className="p-3">
            <dt className="text-xs text-muted">{t.market.vol}</dt>
            <dd className="num">{formatCompact(tk.volumeQuote, locale, latin)}</dd>
          </Card>
        </dl>
      ) : null}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="ghost" onClick={() => dispatch({ type: "TOGGLE_WATCH", symbol })}>
          {watched ? t.symbol.unwatch : t.symbol.watch}
        </Button>
        <Button onClick={() => tab("yar")}>{t.symbol.analyze}</Button>
      </div>
      <Card className="mt-3">
        <p className="mb-2 text-sm font-semibold">{t.symbol.alert}</p>
        <div className="flex gap-2">
          <select
            value={op}
            onChange={(e) => setOp(e.target.value as "above" | "below")}
            className="min-h-11 field px-2 text-sm"
          >
            <option value="above">{t.symbol.above}</option>
            <option value="below">{t.symbol.below}</option>
          </select>
          <input
            dir="ltr"
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder={tk ? String(tk.price) : ""}
            className="num min-h-11 min-w-0 flex-1 field px-3 text-sm"
          />
          <Button
            onClick={() => {
              const n = Number(price);
              if (!Number.isFinite(n) || n <= 0) return;
              dispatch({ type: "ADD_ALERT", symbol, op, price: n });
              setPrice("");
            }}
          >
            {t.save}
          </Button>
        </div>
      </Card>
      <p className="mt-3 text-sm text-muted">{locale === "en" ? q.en : q.fa}</p>
      <div className="mt-3">
        <WhatIf initialSymbol={symbol} lockSymbol />
      </div>
      {/* Trigger: coin detail during a big daily move (|24h change| ≥ 3%). */}
      <LBankBanner context="move" when={tk != null && Math.abs(tk.changePct) >= 3} className="mt-3" />
    </div>
  );
}
