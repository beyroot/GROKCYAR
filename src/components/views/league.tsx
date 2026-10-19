import { DuelCard } from "@/components/features/duel-card";
import { XP_REWARD } from "@/lib/games";
import { LBankBanner } from "@/components/lbank-banner";
import { useState } from "react";
import { toast } from "sonner";
import { Button, Card, EmptyState, PageHead } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatSignedPct, formatUsdt, priceToMicro } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import { useBoard } from "@/lib/use-board";

const BENCH = [
  { name: "آرام", pnl: 6.4 },
  { name: "صبر", pnl: 2.1 },
  { name: "شب‌رو", pnl: 0.6 },
  { name: "شتاب", pnl: -1.8 },
  { name: "دفتر", pnl: -4.2 },
];

export function League() {
  const { t, locale, latin } = useI18n();
  const { state, dispatch } = useApp();
  const board = useBoard();
  const [symbol, setSymbol] = useState("BTC");
  const [amount, setAmount] = useState("100");
  const tickers = board.data?.tickers ?? [];

  let equity = state.paper.cashMicro;
  for (const pos of state.paper.positions) {
    const px = tickers.find((tk) => tk.symbol === pos.symbol)?.price;
    if (!px) continue;
    equity += Number((BigInt(pos.qtyMicro) * BigInt(priceToMicro(px))) / 1_000_000n);
  }
  const pnl = ((equity - state.paper.startMicro) / state.paper.startMicro) * 100;
  const rows = [
    { name: t.you, pnl, mine: true },
    ...BENCH.map((b) => ({ name: b.name, pnl: b.pnl, mine: false })),
  ].sort((a, b) => b.pnl - a.pnl);

  function buy() {
    const tk = tickers.find((row) => row.symbol === symbol);
    const usdt = Number(amount);
    if (!tk || !Number.isFinite(usdt) || usdt <= 0) {
      toast(t.league.bad);
      return;
    }
    const before = state.paper.positions.length;
    dispatch({
      type: "OPEN_PAPER",
      symbol,
      spendMicro: Math.round(usdt * 1_000_000),
      priceMicro: priceToMicro(tk.price),
      now: Date.now(),
    });
    if (before === state.paper.positions.length && state.paper.cashMicro < Math.round(usdt * 1_000_000)) {
      toast(t.league.bad);
    } else {
      dispatch({ type: "ADD_XP", amount: XP_REWARD.leagueTrade });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.league.title} />
      <p className="text-sm text-muted">{t.league.note}</p>
      <Card>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-xs text-muted">{t.league.cash}</p>
            <p className="num text-lg font-semibold">{formatUsdt(state.paper.cashMicro, locale, latin)}</p>
          </div>
          <div>
            <p className="text-xs text-muted">{t.league.equity}</p>
            <p className="num text-lg font-semibold">{formatUsdt(equity, locale, latin)}</p>
          </div>
          <div>
            <p className="text-xs text-muted">{t.league.pnl}</p>
            <p className={cn("num text-lg font-semibold", pnl >= 0 ? "text-buy" : "text-sell")}>
              {formatSignedPct(pnl, locale, latin)}
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs text-muted">{t.league.spotOnly}</p>
      </Card>
      <div className="flex gap-2">
        <select
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          className="min-h-11 field px-2 text-sm"
        >
          {tickers.map((tk) => (
            <option key={tk.symbol}>{tk.symbol}</option>
          ))}
        </select>
        <input
          dir="ltr"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label={t.league.amount}
          className="num min-h-11 min-w-0 flex-1 field px-3"
        />
        <Button onClick={buy}>{t.league.open}</Button>
      </div>
      <h2 className="text-sm font-semibold">{t.league.positions}</h2>
      {state.paper.positions.length === 0 ? (
        <EmptyState title={t.league.empty} />
      ) : (
        state.paper.positions.map((pos) => {
          const px = tickers.find((tk) => tk.symbol === pos.symbol)?.price ?? pos.entryMicro / 1_000_000;
          const mark = Number((BigInt(pos.qtyMicro) * BigInt(priceToMicro(px))) / 1_000_000n);
          const openPnl = mark - pos.costMicro;
          return (
            <Card key={pos.id} className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{pos.symbol}</p>
                <p className={cn("num text-sm", openPnl >= 0 ? "text-buy" : "text-sell")}>
                  {formatUsdt(openPnl, locale, latin)}
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={() =>
                  dispatch({
                    type: "CLOSE_PAPER",
                    id: pos.id,
                    priceMicro: priceToMicro(px),
                    now: Date.now(),
                  })
                }
              >
                {t.league.close}
              </Button>
            </Card>
          );
        })
      )}
      <h2 className="text-sm font-semibold">{t.league.board}</h2>
      <ol className="flex flex-col gap-2">
        {rows.map((row, index) => (
          <li
            key={row.name}
            className={cn(
              "flex items-center gap-3 rounded-2xl border px-3 py-3",
              row.mine ? "bg-gold/10 shadow-[inset_0_0_0_0.5px_var(--gold)]" : "bg-surface",
            )}
          >
            <span className="num w-6 text-muted">{index + 1}</span>
            <span className="flex-1 font-semibold">{row.name}</span>
            <span className={cn("num", row.pnl >= 0 ? "text-buy" : "text-sell")}>
              {formatSignedPct(row.pnl, locale, latin)}
            </span>
          </li>
        ))}
      </ol>
      {state.paper.trades.length > 0 ? (
        <>
          <h2 className="text-sm font-semibold">{t.league.history}</h2>
          {state.paper.trades.slice(0, 8).map((trade) => (
            <div key={trade.id} className="flex justify-between text-sm">
              <span>{trade.symbol}</span>
              <span className={cn("num", trade.pnlMicro >= 0 ? "text-buy" : "text-sell")}>
                {formatUsdt(trade.pnlMicro, locale, latin)}
              </span>
            </div>
          ))}
        </>
      ) : null}
      <Button variant="danger" onClick={() => dispatch({ type: "RESET_PAPER" })}>
        {t.league.reset}
      </Button>
      <DuelCard equityMicro={equity} />
      {/* Trigger: after a winning paper result (closed profit or positive equity). */}
      <LBankBanner
        context="league"
        when={state.paper.trades.some((tr) => tr.pnlMicro > 0) || (state.paper.positions.length > 0 && pnl > 0)}
      />
    </div>
  );
}
