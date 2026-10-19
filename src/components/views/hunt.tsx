import { useEffect, useState } from "react";
import { toast } from "sonner";
import { IconDumbbell } from "@/components/icons";
import { useNav } from "@/components/nav";
import { Button, Card, PageHead } from "@/components/ui";
import { mistakeFlags } from "@/lib/engine";
import { dueDay, HUNT_DAYS, submitDrill, type HuntKind, type HuntProgress } from "@/lib/hunt";
import { listHuntQueue, loadHunt, reviewHunt, saveHunt, type HuntQueueRow } from "@/lib/hunt.functions";
import { formatNumber, formatUsdt } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useApp } from "@/lib/store";

function statusLabel(status: string, t: ReturnType<typeof useI18n>["t"]) {
  if (status === "pending") return t.hunt.pending;
  if (status === "redo") return t.hunt.redo;
  if (status === "accepted") return t.hunt.accepted;
  return "";
}

export function HuntCard() {
  const { t } = useI18n();
  const { state } = useApp();
  const { push } = useNav();
  const day = dueDay(state.hunt, Date.now());
  const open = day == null ? null : state.hunt.drills.find((drill) => drill.day === day);
  const title = !state.hunt.startedAt
    ? t.hunt.start
    : day == null
      ? t.hunt.rest
      : day > HUNT_DAYS
        ? `${t.hunt.alumni} · ${day - HUNT_DAYS}`
        : `${t.hunt.day} ${day} ${t.hunt.of}`;
  return (
    <button type="button" onClick={() => push({ name: "hunt" })} className="glass-card flex items-center gap-3 p-4 text-start">
      <span className="icon-chip">
        <IconDumbbell className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold text-gold">{t.hunt.kicker}</span>
        <span className="block truncate font-extrabold">{title}</span>
        <span className="block truncate text-sm text-muted">
          {open ? statusLabel(open.status, t) || t.hunt.kinds[open.kind] : t.hunt.startBody}
        </span>
      </span>
    </button>
  );
}

export function Hunt() {
  const { t, locale, latin } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const hunt = state.hunt;
  const now = Date.now();
  const day = dueDay(hunt, now);
  const open = day == null ? null : hunt.drills.find((drill) => drill.day === day);
  const kind: HuntKind | null = open?.kind ?? (day == null ? null : day > HUNT_DAYS || day % 7 === 0 ? "review" : (["size", "invalidation", "paper", "wait"] as const)[(day - 1) % 4]);
  const trades = state.paper.trades.slice(-5);
  const flags = mistakeFlags(state.paper.trades, now, state.paper.cashMicro);

  useEffect(() => {
    void loadHunt()
      .then((remote) => dispatch({ type: "SET_HUNT", hunt: remote }))
      .catch(() => undefined);
  }, [dispatch]);

  async function persist(next: HuntProgress, journal: string | null) {
    setBusy(true);
    const saved = await saveHunt({ data: { ...next, locale } }).catch(() => null);
    setBusy(false);
    if (!saved) {
      toast(t.admin.failed);
      return;
    }
    dispatch({ type: "SET_HUNT", hunt: saved });
    if (journal) dispatch({ type: "ADD_JOURNAL", text: journal, now: Date.now() });
    setText("");
  }

  async function begin() {
    await persist({ ...hunt, startedAt: hunt.startedAt ?? Date.now() }, null);
  }

  async function send() {
    const next = submitDrill(hunt, text, Date.now(), locale);
    if ("error" in next) {
      toast(next.error === "waiting" ? t.hunt.waiting : t.hunt.closed);
      return;
    }
    const drill = next.drills[0];
    await persist(next, drill ? `${t.hunt.title} · ${t.hunt.day} ${drill.day}\n${drill.text}` : null);
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHead title={t.hunt.title} onBack={pop} />
      <p className="text-sm font-bold text-gold">{t.hunt.kicker}</p>
      {!hunt.startedAt ? (
        <Card>
          <p className="text-sm leading-7 text-muted">{t.hunt.startBody}</p>
          <Button className="mt-4" disabled={busy} onClick={() => void begin()}>
            {t.hunt.start}
          </Button>
        </Card>
      ) : (
        <Card className="flex flex-col gap-3">
          <p className="text-2xl font-extrabold">
            {day == null
              ? t.hunt.rest
              : day > HUNT_DAYS
                ? `${t.hunt.alumni} · ${day - HUNT_DAYS}`
                : `${t.hunt.day} ${day} ${t.hunt.of}`}
          </p>
          {day != null && day > HUNT_DAYS ? <p className="text-sm text-muted">{t.hunt.alumniBody}</p> : null}
          {kind ? <p className="text-sm leading-7">{t.hunt.kinds[kind]}</p> : null}
          {kind === "review" ? (
            <div className="text-sm text-muted">
              <p>{t.hunt.paperLine}</p>
              {trades.length === 0 ? <p>—</p> : null}
              {trades.map((trade) => (
                <p key={trade.id} className="num">
                  {trade.symbol} · {formatUsdt(trade.pnlMicro, locale, latin)}
                </p>
              ))}
              <p className="mt-1">{flags.length ? flags.map((flag) => t.hunt.flags[flag]).join(" · ") : t.hunt.noFlags}</p>
            </div>
          ) : null}
          {open?.yar ? <p className="rounded-[var(--r-md)] bg-gold-soft px-3 py-2 text-sm">{open.yar}</p> : null}
          {open?.note ? (
            <p className="text-sm">
              <span className="font-bold">{t.hunt.coach}: </span>
              {open.note}
            </p>
          ) : null}
          {open?.status === "pending" ? <p className="text-sm text-muted">{t.hunt.waiting}</p> : null}
          {day != null && open?.status !== "pending" ? (
            <>
              <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} className="field" />
              <Button disabled={busy || text.trim().length < 5} onClick={() => void send()}>
                {t.hunt.send}
              </Button>
              <p className="text-xs text-muted">{t.hunt.journal}</p>
            </>
          ) : null}
        </Card>
      )}
    </div>
  );
}

export function HuntQueue() {
  const { t, locale, latin } = useI18n();
  const meId = useApp().state.admin;
  const [rows, setRows] = useState<HuntQueueRow[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});

  function refresh() {
    void listHuntQueue()
      .then(setRows)
      .catch(() => setRows([]));
  }

  useEffect(() => {
    refresh();
  }, []);

  async function decide(row: HuntQueueRow, accept: boolean) {
    if (row.day == null) return;
    const res = await reviewHunt({ data: { userId: row.userId, day: row.day, accept, note: notes[row.userId] ?? "" } }).catch(() => null);
    if (!res?.ok) {
      toast(res?.error === "SELF" ? t.admin.self : t.admin.failed);
      return;
    }
    toast(t.admin.saved);
    refresh();
  }

  if (!meId) return null;
  const waiting = rows.filter((row) => row.status === "pending" || row.status === "redo");
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted">{formatNumber(waiting.length, locale, latin)}</p>
      {rows.length === 0 ? <p className="text-sm text-muted">{t.admin.emptyUsers}</p> : null}
      {rows.map((row) => (
        <Card key={row.userId} className="flex flex-col gap-2">
          <p className="font-bold">{row.name || row.email || row.userId.slice(0, 8)}</p>
          <p className="num text-sm text-gold">
            {row.day == null ? t.hunt.rest : row.day > HUNT_DAYS ? `${t.hunt.alumni} ${row.day - HUNT_DAYS}` : `${t.hunt.day} ${row.day} ${t.hunt.of}`}
            {row.status !== "none" && row.status !== "rest" ? ` · ${statusLabel(row.status, t)}` : ""}
          </p>
          {row.text ? <p className="text-sm leading-6">{row.text}</p> : null}
          {row.yar ? <p className="text-xs text-muted">{row.yar}</p> : null}
          {row.status === "pending" || row.status === "redo" ? (
            <>
              <input
                value={notes[row.userId] ?? ""}
                onChange={(e) => setNotes((prev) => ({ ...prev, [row.userId]: e.target.value }))}
                placeholder={t.hunt.coach}
                className="field"
              />
              <div className="flex gap-2">
                <Button onClick={() => void decide(row, true)}>{t.admin.accept}</Button>
                <Button variant="danger" onClick={() => void decide(row, false)}>
                  {t.hunt.redo}
                </Button>
              </div>
            </>
          ) : null}
        </Card>
      ))}
    </div>
  );
}
