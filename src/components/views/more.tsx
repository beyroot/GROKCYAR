import { XP_REWARD } from "@/lib/games";
import { LBankBanner } from "@/components/lbank-banner";
import { IconCheck, IconCopy, IconReferral, IconShare } from "@/components/icons";
import { REF_PARAM, REF_STORAGE_KEY } from "@/lib/referral-link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useNav } from "@/components/nav";
import { Button, Card, ChoiceRow, EmptyState, PageHead } from "@/components/ui";
import { LESSONS } from "@/lib/academy";
import { requestOrder } from "@/lib/account.functions";
import { evaluateSignal, mistakeFlags, trackStats, WAIT_NOTE_EN, WAIT_NOTE_FA } from "@/lib/engine";
import { formatIrt, formatNumber, formatPx, formatSignedPct, formatUsdt, formatWhen } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useApp, type PayOrder } from "@/lib/store";
import { useBoard } from "@/lib/use-board";
import { cn } from "@/lib/cn";

const PRODUCTS = [
  { id: "c10", credits: 10, stars: 100, toman: 190_000 },
  { id: "c30", credits: 33, stars: 250, toman: 490_000 },
  { id: "c100", credits: 115, stars: 700, toman: 1_390_000 },
  { id: "pro", credits: 0, stars: 450, toman: 890_000 },
] as const;

export function Academy() {
  const { t, locale } = useI18n();
  const { state } = useApp();
  const { push, pop } = useNav();
  return (
    <div>
      <PageHead title={t.academy.title} onBack={pop} />
      <ul className="flex flex-col gap-2">
        {LESSONS.map((lesson, index) => {
          const done = state.lessons[lesson.id]?.done;
          return (
            <li key={lesson.id}>
              <button
                type="button"
                onClick={() => push({ name: "lesson", id: lesson.id })}
                className="flex min-h-16 w-full items-center gap-3 glass-card px-3 text-start"
              >
                <span className="num w-6 text-muted">{index + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{lesson.title[locale]}</span>
                  <span className="text-xs text-muted">
                    {lesson.minutes} {t.academy.min}
                  </span>
                </span>
                {done ? <span className="text-xs text-buy">{t.academy.pass}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function LessonView({ id }: { id: string }) {
  const { t, locale } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const lesson = LESSONS.find((item) => item.id === id);
  const [picks, setPicks] = useState<number[]>(lesson ? lesson.quiz.map(() => -1) : []);
  const [result, setResult] = useState<number | null>(state.lessons[id]?.score ?? null);
  if (!lesson) return null;
  const done = state.lessons[id]?.done;

  return (
    <div className="flex flex-col gap-3">
      <PageHead title={lesson.title[locale]} onBack={pop} />
      {lesson.body[locale].map((p) => (
        <p key={p} className="text-sm leading-6">
          {p}
        </p>
      ))}
      {lesson.quiz.map((quiz, qi) => (
        <Card key={quiz.q[locale]}>
          <p className="mb-2 text-sm font-semibold">{quiz.q[locale]}</p>
          <div className="flex flex-col gap-2">
            {quiz.choices.map((choice, ci) => (
              <button
                key={choice[locale]}
                type="button"
                onClick={() => setPicks((prev) => prev.map((n, i) => (i === qi ? ci : n)))}
                className={cn(
                  "min-h-11 rounded-xl border px-3 text-start text-sm",
                  picks[qi] === ci ? "border-gold text-gold" : "border-border",
                )}
              >
                {choice[locale]}
              </button>
            ))}
          </div>
        </Card>
      ))}
      <Button
        disabled={done || picks.some((n) => n < 0)}
        onClick={() => {
          const correct = lesson.quiz.filter((quiz, i) => picks[i] === quiz.answer).length;
          const score = Math.round((correct / lesson.quiz.length) * 100);
          setResult(score);
          if (score >= 100) dispatch({ type: "LESSON", id, score });
          else toast(t.academy.fail);
        }}
      >
        {done ? t.academy.pass : t.academy.submit}
      </Button>
      {result != null ? (
        <p className="text-sm text-muted">
          {t.academy.score}: {result}
        </p>
      ) : null}
      {/* Trigger: lesson just completed (quiz passed). */}
      <LBankBanner context="lesson" when={Boolean(done)} />
    </div>
  );
}

export function Journal() {
  const { t, locale } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const [text, setText] = useState("");
  const equity = state.paper.cashMicro;
  const flags = mistakeFlags(state.paper.trades, Date.now(), equity || state.paper.startMicro);
  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.journal.title} onBack={pop} />
      <Card>
        {flags.length === 0 ? <p className="text-sm">{t.journal.calm}</p> : null}
        {flags.includes("overtrade") ? <p className="text-sm text-wait">{t.journal.overtrade}</p> : null}
        {flags.includes("revenge") ? <p className="text-sm text-sell">{t.journal.revenge}</p> : null}
        {flags.includes("risk") ? <p className="text-sm text-sell">{t.journal.risk}</p> : null}
      </Card>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={t.journal.ph}
        className="min-h-28 glass-card p-3 text-sm outline-none"
      />
      <Button
        onClick={() => {
          if (!text.trim()) return;
          dispatch({ type: "ADD_JOURNAL", text: text.trim(), now: Date.now() });
          setText("");
        }}
      >
        {t.journal.add}
      </Button>
      {state.journal.length === 0 ? <EmptyState title={t.journal.empty} /> : null}
      {state.journal.map((note) => (
        <Card key={note.id}>
          <p className="text-xs text-muted">{formatWhen(note.at, locale)}</p>
          <p className="mt-1 text-sm">{note.text}</p>
        </Card>
      ))}
    </div>
  );
}

export function Alerts() {
  const { t, locale, latin } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  return (
    <div>
      <PageHead title={t.alerts.title} onBack={pop} />
      {state.alerts.length === 0 ? <EmptyState title={t.alerts.empty} /> : null}
      <ul className="flex flex-col gap-2">
        {state.alerts.map((alert) => (
          <li key={alert.id} className="flex items-center gap-3 glass-card px-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{alert.symbol}</p>
              <p className="num text-sm text-muted">
                {alert.op === "above" ? t.symbol.above : t.symbol.below} {formatPx(alert.price, locale, latin)}
              </p>
            </div>
            <Button variant="ghost" onClick={() => dispatch({ type: "REMOVE_ALERT", id: alert.id })}>
              {t.cancel}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Track() {
  const { t, locale, latin } = useI18n();
  const { state } = useApp();
  const { pop } = useNav();
  const board = useBoard();
  const rows = state.analyses.map((a) => {
    const price = board.data?.tickers.find((tk) => tk.symbol === a.symbol)?.price ?? null;
    const ev = !a.locked || price == null ? { outcome: a.bias === "WAIT" ? ("skipped" as const) : ("open" as const), r: null } : evaluateSignal(a, price);
    return { a, ev, price };
  });
  const stats = trackStats(rows.filter((r) => r.a.locked).map((r) => r.ev));
  const label = { win: t.trackPage.win, loss: t.trackPage.loss, open: t.trackPage.open, skipped: t.trackPage.wait };
  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.trackPage.title} onBack={pop} />
      <p className="text-sm text-gold">{t.trackHonest}</p>
      <div className="grid grid-cols-3 gap-2 text-center">
        <Card className="p-3">
          <p className="text-xs text-muted">{t.winRate}</p>
          <p className="num text-xl font-semibold">{stats.winRate == null ? "—" : `${stats.winRate}%`}</p>
        </Card>
        <Card className="p-3">
          <p className="text-xs text-muted">{t.avgR}</p>
          <p className="num text-xl font-semibold">{stats.avgR ?? "—"}</p>
        </Card>
        <Card className="p-3">
          <p className="text-xs text-muted">{t.dd}</p>
          <p className="num text-xl font-semibold">{stats.maxDd}</p>
        </Card>
      </div>
      {state.analyses.length === 0 ? <EmptyState title={t.trackPage.empty} /> : null}
      {rows.map(({ a, ev }) => (
        <Card key={a.id}>
          <div className="flex items-center justify-between">
            <p className="font-semibold">
              {a.symbol} · {a.bias}
            </p>
            <span className="text-xs text-muted">{a.locked ? label[ev.outcome] : t.stale}</span>
          </div>
          <p className="mt-1 text-sm">{a.invalidation}</p>
          <p className="num mt-1 text-xs text-muted">
            {a.bias === "WAIT"
              ? `${locale === "en" ? WAIT_NOTE_EN : WAIT_NOTE_FA} · ${formatWhen(a.at, locale)}`
              : `${formatPx(a.entry, locale, latin)} → ${formatPx(a.stop, locale, latin)} · ${formatWhen(a.at, locale)}`}
          </p>
        </Card>
      ))}
    </div>
  );
}

export function Settings() {
  const { t, locale } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const [fact, setFact] = useState("");
  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.settings.title} onBack={pop} />
      <Card>
        <p className="mb-2 text-sm text-muted">{t.settings.lang}</p>
        <ChoiceRow
          value={state.locale}
          onChange={(id) => dispatch({ type: "SET_LOCALE", locale: id })}
          options={[
            { id: "fa", label: "فارسی" },
            { id: "en", label: "English" },
          ]}
        />
      </Card>
      <Card>
        <p className="mb-2 text-sm text-muted">{t.settings.theme}</p>
        <ChoiceRow
          value={state.theme}
          onChange={(id) => dispatch({ type: "SET_THEME", theme: id })}
          options={[
            { id: "dark", label: t.settings.dark },
            { id: "light", label: t.settings.light },
          ]}
        />
      </Card>
      <button
        type="button"
        onClick={() => dispatch({ type: "SET_LATIN", latin: !state.latinDigits })}
        className="flex min-h-14 items-center justify-between glass-card px-3 text-start text-sm"
      >
        <span>{t.settings.latin}</span>
        <span className={state.latinDigits ? "text-gold" : "text-muted"}>{state.latinDigits ? "ON" : "OFF"}</span>
      </button>
      <Card>
        <p className="mb-2 text-sm font-semibold">{t.settings.memory}</p>
        <div className="flex gap-2">
          <input
            value={fact}
            onChange={(e) => setFact(e.target.value)}
            placeholder={t.settings.memoryPh}
            className="min-h-11 min-w-0 flex-1 field px-3 text-sm"
          />
          <Button
            onClick={() => {
              if (!fact.trim()) return;
              dispatch({ type: "ADD_MEMORY", fact: fact.trim(), now: Date.now() });
              setFact("");
            }}
          >
            {t.save}
          </Button>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {state.memory.map((m) => (
            <li key={m.id} className="flex items-center gap-2 text-sm">
              <span className="flex-1">{m.fact}</span>
              <button type="button" className="text-xs text-muted" onClick={() => dispatch({ type: "DEL_MEMORY", id: m.id })}>
                {t.settings.forget}
              </button>
            </li>
          ))}
        </ul>
      </Card>
      <Button
        variant="ghost"
        onClick={() => {
          const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "cryptoyar.json";
          a.click();
        }}
      >
        {t.settings.export}
      </Button>
      <Button variant="danger" onClick={() => dispatch({ type: "RESET" })}>
        {t.settings.reset}
      </Button>
      <p className="text-xs text-muted">{t.settings.about}</p>
      <p className="text-xs text-muted">{locale === "fa" ? "تهران" : "Tehran"}</p>
    </div>
  );
}

export function Referral() {
  const { t } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("https://mycryptoyar.grok.me");
  useEffect(() => {
    setOrigin(window.location.origin);
    // Prefill a code that arrived via ?ref= (captured on first load in app.tsx).
    try {
      const incoming = localStorage.getItem(REF_STORAGE_KEY);
      if (incoming && incoming !== state.referralCode) setCode(incoming);
    } catch {
      /* ignore */
    }
  }, [state.referralCode]);
  const link = `${origin}/?${REF_PARAM}=${encodeURIComponent(state.referralCode)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    toast("لینک دعوت کپی شد");
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function share() {
    const data = { title: "کریپتویار", text: "با لینک من به کریپتویار بپیوند:", url: link };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(data);
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHead title={t.referral.title} onBack={pop} />
      <section className="card-hero p-5">
        <span className="icon-chip mb-3">
          <IconReferral className="size-6" />
        </span>
        <h2 className="text-xl font-extrabold">دوستانت را به کریپتویار دعوت کن</h2>
        <p className="mt-1 text-sm leading-6 text-muted">لینک اختصاصی‌ات را بفرست؛ هر کس با این لینک وارد شود، دعوتش به نام تو ثبت می‌شود.</p>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold">لینک دعوت تو</span>
          <span className="flex items-center gap-2 rounded-[var(--r-md)] bg-bg-2 p-1.5 ps-3 ring-1 ring-inset ring-[var(--border-strong)]">
            <input
              readOnly
              value={link}
              dir="ltr"
              onFocus={(e) => e.currentTarget.select()}
              className="num min-w-0 flex-1 bg-transparent text-left text-sm text-fg outline-none"
              aria-label="لینک دعوت"
            />
            <button
              type="button"
              onClick={() => void copyLink()}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[10px] px-3 text-sm font-bold transition-colors",
                copied ? "bg-buy/15 text-buy" : "bg-surface-2 text-fg hover:bg-surface-3",
              )}
              aria-live="polite"
            >
              {copied ? <IconCheck className="size-4" /> : <IconCopy className="size-4" />}
              {copied ? "کپی شد" : "کپی لینک"}
            </button>
          </span>
        </label>
        <Button className="mt-3 w-full" onClick={() => void share()}>
          <IconShare className="size-5" />
          اشتراک‌گذاری لینک
        </Button>
        <p className="mt-3 text-xs text-muted">
          کد تو: <span className="num font-bold text-gold">{state.referralCode}</span>
        </p>
      </section>
      <p className="text-sm text-muted">{t.referral.body}</p>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const entered = code.trim().toUpperCase();
          if (state.referralApplied || entered !== "YAR5" || entered === state.referralCode) {
            toast(t.referral.bad);
            return;
          }
          void requestOrder({ data: { productId: "referral", method: "card", credits: 5, note: entered } })
            .then((res) => {
              if (!res?.ok) {
                toast(t.yar.failed);
                return;
              }
              dispatch({ type: "REFERRAL", code: entered, now: Date.now() });
              dispatch({ type: "ADD_XP", amount: XP_REWARD.referral });
              dispatch({
                type: "ADD_ORDER",
                order: {
                  id: res.id,
                  productId: "referral",
                  method: "card",
                  status: "pending_review",
                  credits: 5,
                  tracking: res.tracking,
                  note: entered,
                  at: Date.now(),
                },
              });
              toast(t.referral.ok);
            })
            .catch(() => toast(t.yar.failed));
        }}
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="کد دعوت دوستت"
          aria-label="کد دعوت دوستت"
          className="num min-h-11 min-w-0 flex-1 field px-3"
        />
        <Button type="submit">{t.referral.apply}</Button>
      </form>
      <LBankBanner context="referral" compact />
    </div>
  );
}

export function Credits() {
  const { t, locale, latin } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const [method, setMethod] = useState<"stars" | "card" | "usdt">("card");
  const [note, setNote] = useState("");
  const methods = ["card", "usdt", "stars"] as const;

  function pay(productId: string, credits: number) {
    void requestOrder({ data: { productId, method, credits, note: note.trim() } })
      .then((res) => {
        if (!res?.ok) {
          toast(t.yar.failed);
          return;
        }
        const order: PayOrder = {
          id: res.id,
          productId,
          method,
          status: "pending_review",
          credits: res.credits,
          tracking: res.tracking,
          note: note.trim(),
          at: Date.now(),
        };
        dispatch({ type: "ADD_ORDER", order });
        toast(t.plans.sent);
      })
      .catch(() => toast(t.yar.failed));
  }

  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.creditsPage.title} onBack={pop} />
      <Card>
        <p className="text-sm text-muted">{t.creditsPage.balance}</p>
        <p className="num text-3xl font-semibold text-gold">{formatNumber(state.credits, locale, latin, 0)}</p>
      </Card>
      <p className="text-xs text-muted">{t.creditsPage.preview}</p>
      <div className="grid grid-cols-3 gap-1">
        {methods.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setMethod(id)}
            className={cn("min-h-11 rounded-xl text-xs", method === id ? "bg-gold text-ink" : "bg-surface-2 text-muted")}
          >
            {id === "stars" ? t.creditsPage.stars : id === "card" ? t.creditsPage.card : t.creditsPage.usdt}
          </button>
        ))}
      </div>
      {method !== "stars" ? (
        <Card>
          <p className="text-xs text-muted">{t.creditsPage.cardNo}</p>
          <p className="num text-lg">6219-8610-0000-1234</p>
          <p className="mt-2 text-xs text-muted">TRC20 TXYZ…demo</p>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={method === "card" ? t.creditsPage.last4 : t.creditsPage.tx}
            className="num mt-2 min-h-11 w-full field px-3 text-sm"
          />
        </Card>
      ) : null}
      {PRODUCTS.map((product) => (
        <Card key={product.id} className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{t.products[product.id]}</p>
            <p className="num text-xs text-muted">
              {product.stars} ★ · {formatIrt(product.toman, locale, latin)}
            </p>
          </div>
          <Button onClick={() => pay(product.id, product.credits)}>{method === "stars" ? t.creditsPage.stars : t.creditsPage.upload}</Button>
        </Card>
      ))}
      <h2 className="text-sm font-semibold">{t.creditsPage.ledger}</h2>
      {state.ledger
        .slice()
        .reverse()
        .slice(0, 12)
        .map((row) => (
          <div key={row.id} className="flex justify-between text-sm">
            <span>{t.creditsPage.reasons[row.reason as keyof typeof t.creditsPage.reasons] ?? row.reason}</span>
            <span className={cn("num", row.delta >= 0 ? "text-buy" : "text-sell")}>
              {row.delta > 0 ? "+" : ""}
              {formatNumber(row.delta, locale, latin, 0)}
            </span>
          </div>
        ))}
      <h2 className="text-sm font-semibold">{t.creditsPage.track}</h2>
      {state.orders.map((order) => (
        <p key={order.id} className="text-sm text-muted">
          {order.tracking} · {order.status === "paid" ? t.creditsPage.paid : order.status === "rejected" ? t.creditsPage.rejected : t.creditsPage.pending}
        </p>
      ))}
    </div>
  );
}

export function Portfolio() {
  const { t, locale, latin } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const board = useBoard();
  const [symbol, setSymbol] = useState("BTC");
  const [qty, setQty] = useState("");
  const [cost, setCost] = useState("");
  const tickers = board.data?.tickers ?? [];
  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.portfolio.title} onBack={pop} />
      <p className="text-sm text-muted">{t.portfolio.empty}</p>
      <div className="grid grid-cols-3 gap-2">
        <select value={symbol} onChange={(e) => setSymbol(e.target.value)} className="min-h-11 field px-2 text-sm">
          {(tickers.length ? tickers : [{ symbol: "BTC" }]).map((tk) => (
            <option key={tk.symbol}>{tk.symbol}</option>
          ))}
        </select>
        <input dir="ltr" inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} placeholder={t.portfolio.qty} className="num min-h-11 field px-2 text-sm" />
        <input dir="ltr" inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} placeholder={t.portfolio.cost} className="num min-h-11 field px-2 text-sm" />
      </div>
      <Button
        onClick={() => {
          const q = Number(qty);
          const c = Number(cost);
          if (!Number.isFinite(q) || q <= 0 || !Number.isFinite(c) || c <= 0) return;
          dispatch({ type: "ADD_HOLDING", symbol, qty: q, costUsdt: c });
          setQty("");
          setCost("");
        }}
      >
        {t.portfolio.add}
      </Button>
      {state.portfolio.map((hold) => {
        const px = tickers.find((tk) => tk.symbol === hold.symbol)?.price ?? null;
        const value = px != null ? hold.qty * px : null;
        const pnl = value != null ? value - hold.qty * hold.costUsdt : null;
        const irt = board.data?.usdtIrt && value != null ? value * board.data.usdtIrt : null;
        return (
          <Card key={hold.id} className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{hold.symbol}</p>
              <p className="num text-sm">
                {value != null ? formatUsdt(Math.round(value * 1_000_000), locale, latin) : "—"}
                {irt != null ? ` · ${formatIrt(irt, locale, latin)}` : ""}
              </p>
              {pnl != null ? (
                <p className={cn("num text-xs", pnl >= 0 ? "text-buy" : "text-sell")}>
                  {formatSignedPct((pnl / (hold.qty * hold.costUsdt)) * 100, locale, latin)}
                </p>
              ) : null}
            </div>
            <Button variant="ghost" onClick={() => dispatch({ type: "REMOVE_HOLDING", id: hold.id })}>
              {t.cancel}
            </Button>
          </Card>
        );
      })}
    </div>
  );
}

export function Legal() {
  const { t } = useI18n();
  const { pop } = useNav();
  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.legal.title} onBack={pop} />
      <p className="text-sm leading-6">{t.legal.p2}</p>
      <p className="text-sm leading-6">{t.legal.p3}</p>
      <p className="text-sm leading-6">{t.legal.p4}</p>
      <p className="text-sm leading-6">{t.legal.p5}</p>
      <p className="text-sm text-gold">{t.slogan}</p>
    </div>
  );
}
