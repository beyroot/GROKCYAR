import { ShareSignalButton } from "@/components/features/share-signal";
import { IconSearch } from "@/components/icons";
import { isKnownSymbol, KNOWN_SYMBOLS, normalizeSymbol, suggestSymbols } from "@/lib/symbol-input";
import { PLAN_RULES } from "@/lib/plans";
import { tradeLevels } from "@/lib/engine";
import { LBankBanner } from "@/components/lbank-banner";
import { useState } from "react";
import { toast } from "sonner";
import { CandleChart } from "@/components/chart";
import { CoinFace } from "@/components/coin";
import { Button, Card, PageHead, SignalCard } from "@/components/ui";
import { chatWithYar, createAnalysis } from "@/lib/api.functions";
import { adjustCredits } from "@/lib/account.functions";
import { tehranDay } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { allows } from "@/lib/plans";
import { analysisQuote, isPro, useApp, type AnalysisRecord } from "@/lib/store";
import { useBoard } from "@/lib/use-board";
import type { Candle } from "@/lib/engine";

import { IconDiamond } from "@/components/icons";
import { COINS } from "@/lib/coins";

export function Yar() {
  const { t, locale } = useI18n();
  const { state, dispatch } = useApp();
  const board = useBoard();
  const [symbolState, setSymbol] = useState("BTC");
  const symbol = symbolState;
  const [tf, setTf] = useState<"15m" | "1h" | "4h" | "1d">("1h");
  const [depth, setDepth] = useState<"quick" | "deep">("quick");
  const [busy, setBusy] = useState(false);
  const [candles, setCandles] = useState<Candle[]>([]);
  const [draft, setDraft] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const latest = state.analyses.find((a) => a.symbol === symbol) ?? state.analyses[0];

  const context = [
    state.profile
      ? `${state.profile.experience} ${state.profile.interest} ${state.profile.risk} ${state.profile.exchange}`
      : "",
    ...state.memory.map((m) => m.fact),
  ]
    .filter(Boolean)
    .join(" | ")
    .slice(0, 680);

  const [symQuery, setSymQuery] = useState("");
  const [symError, setSymError] = useState<string | null>(null);
  const [symOpen, setSymOpen] = useState(false);
  const suggestions = suggestSymbols(symQuery);

  /** Validate typed text against the server-supported list and the plan's symbol limit. */
  function pickSymbol(raw: string): string | null {
    const sym = normalizeSymbol(raw);
    if (!sym) return null;
    if (!isKnownSymbol(sym)) {
      setSymError(locale === "en" ? `${sym} isn't supported yet.` : `نماد ${sym} پشتیبانی نمی‌شود.`);
      return null;
    }
    if (KNOWN_SYMBOLS.indexOf(sym) >= PLAN_RULES[state.plan].market) {
      setSymError(locale === "en" ? `${sym} unlocks with Plus.` : `نماد ${sym} با پلن پلاس باز می‌شود.`);
      return null;
    }
    setSymError(null);
    setSymbol(sym);
    setSymQuery(sym);
    setSymOpen(false);
    return sym;
  }

  async function run(override?: string) {
    const symbol = override ?? symbolState;
    if (depth === "deep" && !allows(state.plan, "deep")) {
      toast(t.yar.plan);
      return;
    }
    const quote = analysisQuote(state, depth);
    if (quote.blocked === "credits") {
      toast(t.yar.needCredit);
      return;
    }
    const key = `an_${crypto.randomUUID()}`;
    const now = Date.now();
    if (quote.cost > 0) {
      const spent = await adjustCredits({ data: { delta: -quote.cost, reason: "spend", key } }).catch(() => null);
      if (!spent?.ok) {
        toast(t.yar.needCredit);
        return;
      }
      dispatch({
        type: "SET_CREDITS",
        credits: spent.credits,
        entry: { id: key, delta: -quote.cost, balanceAfter: spent.credits, reason: "spend", idempotencyKey: key, at: now },
      });
    }
    setBusy(true);
    try {
      const res = await createAnalysis({
        data: { symbol, interval: tf, locale, depth, context },
      });
      if (!res.ok) {
        if (quote.cost > 0) {
          const back = await adjustCredits({ data: { delta: quote.cost, reason: "refund", key: `refund:${key}` } }).catch(() => null);
          if (back?.ok) {
            dispatch({
              type: "SET_CREDITS",
              credits: back.credits,
              entry: {
                id: `refund:${key}`,
                delta: quote.cost,
                balanceAfter: back.credits,
                reason: "refund",
                idempotencyKey: `refund:${key}`,
                at: Date.now(),
              },
            });
          }
        }
        toast(res.error === "QUOTA" ? t.yar.quota : res.error === "PLAN" ? t.yar.plan : res.error === "RATE_LIMITED" ? t.offline : t.yar.failed);
        return;
      }
      setCandles(res.candles);
      const record: AnalysisRecord = {
        id: key,
        symbol: res.symbol,
        bias: res.levels.bias,
        confidence: res.levels.confidence,
        entry: res.levels.entry,
        stop: res.levels.stop,
        targets: res.levels.targets,
        rr: res.levels.rr,
        invalidation: locale === "en" ? res.levels.invalidation.en : res.levels.invalidation.fa,
        commentary: res.commentary,
        reasons: locale === "en" ? res.levels.reasons.en : res.levels.reasons.fa,
        provider: res.provider,
        stale: res.stale,
        locked: !res.stale,
        at: res.at,
        feedback: null,
        interval: res.interval,
      };
      dispatch({
        type: "ADD_ANALYSIS",
        record,
        day: tehranDay(),
        countAs: depth === "deep" ? 2 : 1,
      });
    } catch {
      if (quote.cost > 0) {
        const back = await adjustCredits({ data: { delta: quote.cost, reason: "refund", key: `refund:${key}` } }).catch(() => null);
        if (back?.ok) {
          dispatch({
            type: "SET_CREDITS",
            credits: back.credits,
            entry: {
              id: `refund:${key}`,
              delta: quote.cost,
              balanceAfter: back.credits,
              reason: "refund",
              idempotencyKey: `refund:${key}`,
              at: Date.now(),
            },
          });
        }
      }
      toast(t.yar.failed);
    } finally {
      setBusy(false);
    }
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || chatBusy) return;
    const day = tehranDay();
    const reset = state.chatDay !== day;
    const freeUsed = reset ? 0 : state.chatFreeUsed;
    const paidMsgs = reset ? 0 : state.chatPaidMsgs;
    const charge = freeUsed >= 5 && paidMsgs % 5 === 0;
    const key = `chat_${crypto.randomUUID()}`;
    if (charge) {
      const spent = await adjustCredits({ data: { delta: -1, reason: "spend", key } }).catch(() => null);
      if (!spent?.ok) {
        toast(t.yar.needCredit);
        return;
      }
      dispatch({
        type: "SET_CREDITS",
        credits: spent.credits,
        entry: { id: key, delta: -1, balanceAfter: spent.credits, reason: "spend", idempotencyKey: key, at: Date.now() },
      });
    }
    setChatBusy(true);
    setDraft("");
    const history = state.chat.slice(-8);
    try {
      const res = await chatWithYar({ data: { locale, message, history, context } });
      if (!res.ok) {
        if (charge) {
          const back = await adjustCredits({ data: { delta: 1, reason: "refund", key: `refund:${key}` } }).catch(() => null);
          if (back?.ok) {
            dispatch({
              type: "SET_CREDITS",
              credits: back.credits,
              entry: {
                id: `refund:${key}`,
                delta: 1,
                balanceAfter: back.credits,
                reason: "refund",
                idempotencyKey: `refund:${key}`,
                at: Date.now(),
              },
            });
          }
        }
        toast(t.offline);
        return;
      }
      dispatch({
        type: "CHAT_COMMIT",
        day,
        freeUsed: Math.min(5, freeUsed + (freeUsed < 5 ? 1 : 0)),
        paidMsgs: freeUsed < 5 ? paidMsgs : paidMsgs + 1,
        messages: [
          ...state.chat,
          { role: "user", text: message, at: Date.now() },
          { role: "yar", text: res.text, at: Date.now() },
        ],
      });
    } catch {
      toast(t.offline);
    } finally {
      setChatBusy(false);
    }
  }

  const freeLeft = Math.max(0, 5 - (state.chatDay === tehranDay() ? state.chatFreeUsed : 0));
  // WAIT signals carry no user-visible trade levels (not on the card, not on the chart).
  const levels = latest ? tradeLevels(latest) : null;
  const isWait = latest?.bias === "WAIT";
  // A WAIT commentary that quotes the reference entry/stop/target numbers is hidden too.
  const commentary =
    latest && isWait && latest.commentary && [latest.entry, latest.stop, ...latest.targets].some((n) => latest.commentary!.includes(String(n)))
      ? null
      : (latest?.commentary ?? null);

  return (
    <div className="flex flex-col gap-3">
      <PageHead
        title={t.yar.title}
        extra={
          <span className="inline-flex items-center gap-1 text-xs text-muted">
            <IconDiamond className="size-3.5 text-gold" />
            {isPro(state) ? t.yar.proFree : state.credits}
          </span>
        }
      />
      <form
        className="relative"
        onSubmit={(e) => {
          e.preventDefault();
          const sym = pickSymbol(symQuery);
          if (sym) void run(sym);
        }}
      >
        <label htmlFor="yar-symbol" className="mb-2 block text-sm font-semibold">
          {locale === "en" ? "Coin symbol" : "نماد ارز"}
        </label>
        <div className="flex gap-2">
          <span className="relative min-w-0 flex-1">
            <IconSearch className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-5 text-muted" />
            <input
              id="yar-symbol"
              dir="ltr"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              role="combobox"
              aria-expanded={symOpen && suggestions.length > 0}
              aria-controls="yar-symbol-list"
              aria-invalid={symError ? true : undefined}
              value={symQuery}
              placeholder="BTC, eth, SOLUSDT…"
              onChange={(e) => {
                setSymQuery(e.target.value);
                setSymOpen(true);
                setSymError(null);
              }}
              onFocus={() => setSymOpen(true)}
              onBlur={() => window.setTimeout(() => setSymOpen(false), 150)}
              className="field num ps-11 text-left uppercase placeholder:normal-case"
            />
          </span>
          <Button type="submit" disabled={busy || !symQuery.trim()} className="shrink-0">
            {locale === "en" ? "Analyze" : "تحلیل"}
          </Button>
        </div>
        {symOpen && suggestions.length > 0 ? (
          <ul id="yar-symbol-list" role="listbox" className="group-list absolute inset-x-0 top-full z-20 mt-1.5 max-h-72 overflow-y-auto">
            {suggestions.map((s) => (
              <li key={s} className="group-row" role="option" aria-selected={s === symbol}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pickSymbol(s)}
                  className="flex min-h-12 w-full items-center gap-3 px-4 text-start hover:bg-surface-2"
                >
                  <CoinFace symbol={s} className="size-6" />
                  <span className="num font-bold">{s}</span>
                  <span className="text-sm text-muted">{locale === "fa" ? COINS[s]?.nameFa : COINS[s]?.name}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {symError ? (
          <p role="alert" className="mt-2 rounded-[var(--r-md)] bg-sell/10 px-3 py-2 text-sm text-sell ring-1 ring-sell/25">
            {symError}
          </p>
        ) : null}
      </form>
      <div className="flex gap-2 overflow-x-auto">
        {Object.keys(COINS).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setSymbol(s);
              setSymQuery("");
              setSymError(null);
            }}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm ${symbol === s ? "bg-surface-2 text-fg shadow-[inset_0_0_0_0.5px_var(--hair)]" : "text-muted"}`}
          >
            <CoinFace symbol={s} className="size-5" />
            {s}
          </button>
        ))}
      </div>
      <div className="seg">
        <button type="button" data-on={depth === "quick"} onClick={() => setDepth("quick")}>
          {t.yar.quick}
        </button>
        <button type="button" data-on={depth === "deep"} onClick={() => setDepth("deep")}>
          {t.yar.deep}
        </button>
      </div>
      <div className="seg" dir="ltr">
        {(["15m", "1h", "4h", "1d"] as const).map((id) => (
          <button key={id} type="button" data-on={tf === id} onClick={() => setTf(id)}>
            {id}
          </button>
        ))}
      </div>
      <Button onClick={() => void run()} disabled={busy}>
        {busy ? t.loading : t.yar.run}
      </Button>
      {latest && latest.symbol === symbol ? (
        <>
          <SignalCard
            symbol={latest.symbol}
            bias={latest.bias}
            confidence={latest.confidence}
            entry={isWait ? undefined : latest.entry}
            stop={isWait ? undefined : latest.stop}
            targets={isWait ? undefined : latest.targets}
            note={commentary || latest.reasons[0] || ""}
            invalidation={latest.invalidation}
          />
          {!isWait ? <ShareSignalButton signal={latest} /> : null}
          <p className="text-xs text-muted">{latest.provider === "grok" ? t.yar.grok : t.yar.rules}</p>
          <p className="text-xs text-muted">{latest.locked ? t.yar.locked : t.yar.unlocked}</p>
          {latest.reasons.slice(commentary ? 0 : 1).map((r) => (
            <p key={r} className="text-sm text-muted">
              {r}
            </p>
          ))}
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => dispatch({ type: "FEEDBACK", id: latest.id, vote: "up" })}>
              {t.yar.up}
            </Button>
            <Button variant="ghost" onClick={() => dispatch({ type: "FEEDBACK", id: latest.id, vote: "down" })}>
              {t.yar.down}
            </Button>
          </div>
          {/* Trigger: right after a BUY/SELL signal (never WAIT), once the user has run ≥2 analyses. */}
          <LBankBanner context="signal" when={!isWait && state.analyses.length >= 2} />
        </>
      ) : null}
      <Card className="overflow-hidden p-2">
        <CandleChart candles={candles} levels={levels && latest?.symbol === symbol ? levels : null} />
      </Card>
      <p className="text-xs text-muted">{t.notAdvice}</p>

      <h2 className="pt-2 text-base font-semibold">{t.yar.chat}</h2>
      <p className="text-xs text-muted">
        {t.yar.freeLeft}: {freeLeft}
      </p>
      <div className="flex flex-col gap-2">
        {state.chat.slice(-8).map((m, i) => (
          <div
            key={`${m.at}-${i}`}
            className={`max-w-[86%] rounded-[20px] px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "self-start bg-gold text-ink" : "self-end glass-card"}`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {t.yar.suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => void send(s)}
            className="min-h-9 rounded-full bg-surface px-3 text-xs text-muted shadow-[inset_0_0_0_0.5px_var(--hair)]"
          >
            {s}
          </button>
        ))}
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void send(draft);
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t.yar.ph}
          className="field min-w-0 flex-1"
        />
        <Button type="submit" disabled={chatBusy}>
          {t.yar.send}
        </Button>
      </form>
      <p className="text-xs text-muted">{board.data?.stale ? t.stale : t.live}</p>
    </div>
  );
}
