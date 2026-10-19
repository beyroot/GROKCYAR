import { useEffect } from "react";
import { toast } from "sonner";
import { IconChartDown, IconChartUp, IconCheckCircle, IconClock, IconClose } from "@/components/icons";
import { Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatPx, tehranDay } from "@/lib/format";
import { canPredict, predictionScore, predictionStreak, resolvePrediction, XP_REWARD, type Prediction } from "@/lib/games";
import { addBadge, useGames } from "@/lib/games-store";
import { useI18n } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import { useBoard } from "@/lib/use-board";

const SYMBOL = "BTC";

/** Daily BTC up/down pick for the next 24h; resolved from the live price. */
export function PredictionCard() {
  const { locale, latin } = useI18n();
  const { dispatch } = useApp();
  const board = useBoard();
  const [games, update] = useGames();
  const price = board.data?.tickers.find((tk) => tk.symbol === SYMBOL)?.price ?? null;
  const today = tehranDay();
  const fa = locale !== "en";

  // Resolve picks older than 24h with the live price; reward wins.
  useEffect(() => {
    if (price == null) return;
    const now = Date.now();
    const pending = games.predictions.filter((p) => !p.result && now - p.at >= 24 * 3600 * 1000);
    if (!pending.length) return;
    let wonXp = 0;
    update((s) => {
      let next = s;
      const predictions = s.predictions.map((p) => {
        const r = resolvePrediction(p, price, now);
        if (r.result && !p.result && r.result.win) {
          wonXp += XP_REWARD.predictWin;
          next = addBadge(next, "predictor");
        }
        return r;
      });
      next = { ...next, predictions };
      if (predictionStreak(predictions) >= 3) next = addBadge(next, "oracle");
      return next;
    });
    if (wonXp) {
      dispatch({ type: "ADD_XP", amount: wonXp });
      toast(fa ? `پیش‌بینی‌ات درست بود! +${wonXp} امتیاز` : `Your call was right! +${wonXp} XP`);
    }
  }, [price, games.predictions, update, dispatch, fa]);

  const open = games.predictions.find((p) => !p.result);
  const can = canPredict(games.predictions, today) && !open;
  const streak = predictionStreak(games.predictions);
  const score = predictionScore(games.predictions);
  const history = [...games.predictions].sort((a, b) => b.at - a.at).slice(0, 6);

  function pick(dir: Prediction["dir"]) {
    if (price == null || !can) return;
    update((s) => ({ ...s, predictions: [{ day: today, symbol: SYMBOL, dir, price, at: Date.now() }, ...s.predictions].slice(0, 60) }));
    dispatch({ type: "ADD_XP", amount: XP_REWARD.predict });
    toast(fa ? `ثبت شد! فردا همین ساعت نتیجه را می‌بینی. +${XP_REWARD.predict}` : `Locked in! Check back in 24h. +${XP_REWARD.predict}`);
  }

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{fa ? "چالش روزانه" : "Daily challenge"}</p>
          <h2 className="section-title mt-0.5">{fa ? "بیت‌کوین تا فردا بالا می‌رود یا پایین؟" : "BTC in 24h: up or down?"}</h2>
        </div>
        <div className="text-center">
          <p className="num text-2xl font-extrabold text-gold">{streak}</p>
          <p className="text-xs text-muted">{fa ? "برد پیاپی" : "win streak"}</p>
        </div>
      </div>

      {open ? (
        <div className="flex items-center gap-3 rounded-[var(--r-md)] bg-bg-2 p-3 ring-1 ring-inset ring-[var(--border)]">
          <IconClock className="size-6 text-gold" />
          <p className="text-sm leading-6">
            {fa ? "انتخاب امروزت: " : "Your pick: "}
            <b className={open.dir === "up" ? "text-buy" : "text-sell"}>{open.dir === "up" ? (fa ? "بالا" : "Up") : fa ? "پایین" : "Down"}</b>
            {fa ? " از قیمت " : " from "}
            <span className="num font-bold">{formatPx(open.price, locale, latin)}</span>
            {fa ? " — نتیجه ۲۴ ساعت بعد." : " — result in 24h."}
          </p>
        </div>
      ) : can ? (
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={price == null}
            onClick={() => pick("up")}
            className="flex min-h-14 items-center justify-center gap-2 rounded-[var(--r-md)] bg-buy/15 text-base font-bold text-buy ring-1 ring-inset ring-buy/35 transition-colors hover:bg-buy/25 disabled:opacity-50"
          >
            <IconChartUp className="size-6" />
            {fa ? "بالا" : "Up"}
          </button>
          <button
            type="button"
            disabled={price == null}
            onClick={() => pick("down")}
            className="flex min-h-14 items-center justify-center gap-2 rounded-[var(--r-md)] bg-sell/15 text-base font-bold text-sell ring-1 ring-inset ring-sell/35 transition-colors hover:bg-sell/25 disabled:opacity-50"
          >
            <IconChartDown className="size-6" />
            {fa ? "پایین" : "Down"}
          </button>
        </div>
      ) : (
        <p className="text-sm text-muted">{fa ? "پیش‌بینی امروز ثبت شده؛ فردا دوباره بیا." : "Today's pick is in. Come back tomorrow."}</p>
      )}

      {price != null ? (
        <p className="text-xs text-muted">
          {fa ? "قیمت فعلی: " : "Now: "}
          <span className="num">{formatPx(price, locale, latin)}</span>
          {score.rate != null ? ` · ${fa ? "درصد برد" : "win rate"} ${score.rate}% (${score.wins}/${score.played})` : ""}
        </p>
      ) : null}

      {history.some((p) => p.result) ? (
        <ul className="flex gap-1.5" aria-label={fa ? "نتایج اخیر" : "Recent results"}>
          {history.map((p) => (
            <li
              key={p.at}
              title={p.day}
              className={cn(
                "grid size-8 place-items-center rounded-full ring-1 ring-inset",
                !p.result ? "text-muted ring-[var(--border)]" : p.result.win ? "bg-buy/15 text-buy ring-buy/40" : "bg-sell/15 text-sell ring-sell/40",
              )}
            >
              {!p.result ? <IconClock className="size-4" /> : p.result.win ? <IconCheckCircle className="size-4" /> : <IconClose className="size-4" />}
            </li>
          ))}
        </ul>
      ) : null}
    </Card>
  );
}
