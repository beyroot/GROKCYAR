import { useEffect, useState } from "react";
import { HuntQueue } from "@/components/views/hunt";
import { toast } from "sonner";
import { useNav } from "@/components/nav";
import { Button, Card, EmptyState, PageHead } from "@/components/ui";
import {
  adminOverview,
  adminUpdateUser,
  decideReview,
  listAdminUsers,
  listReviews,
  type AdminOverview,
  type AdminUser,
  type ReviewRow,
} from "@/lib/account.functions";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { cn } from "@/lib/cn";
import { formatNumber, formatWhen } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { PlanId } from "@/lib/plans";
import { useApp } from "@/lib/store";

function labelOf(row: AdminUser, phoneLabel: string) {
  if (row.email.endsWith("@phone.cryptoyar.app")) {
    return `${phoneLabel} ····${row.email.replace(/\D/g, "").slice(-4)}`;
  }
  return row.email || row.name || row.id.slice(0, 8);
}

function Stat({ label, value, onClick }: { label: string; value: string; onClick?: () => void }) {
  const inner = (
    <>
      <p className="num text-2xl font-extrabold text-gold">{value}</p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </>
  );
  if (!onClick) return <Card className="p-3">{inner}</Card>;
  return (
    <button type="button" onClick={onClick} className="glass-card p-3 text-start">
      {inner}
    </button>
  );
}

function UserRow({ row, self, onChanged }: { row: AdminUser; self: boolean; onChanged: () => void }) {
  const { t, locale, latin } = useI18n();
  const [delta, setDelta] = useState("5");
  const [busy, setBusy] = useState(false);

  async function run(patch: { creditsDelta?: number; plan?: PlanId; makeAdmin?: boolean }) {
    setBusy(true);
    const res = await adminUpdateUser({ data: { userId: row.id, ...patch } }).catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      toast(res?.error === "SELF" ? t.admin.self : t.admin.failed);
      return;
    }
    toast(t.admin.saved);
    onChanged();
  }

  const amount = Number(delta);
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-bold">{row.name || labelOf(row, t.admin.phoneUser)}</p>
          <p className="truncate text-sm text-muted" dir="ltr">
            {labelOf(row, t.admin.phoneUser)}
          </p>
          <p className="num mt-1 text-xs text-muted">
            {t.plans[row.plan]} · {formatNumber(row.credits, locale, latin)} {t.credits}
            {row.phoneLast4 ? ` · ····${row.phoneLast4}` : ""} · {row.referral}
            {row.createdAt ? ` · ${formatWhen(row.createdAt, locale)}` : ""}
          </p>
        </div>
        {self ? <span className="rounded-full bg-gold-soft px-2 py-1 text-xs font-bold text-gold">{t.admin.you}</span> : null}
        {!self && row.admin ? <span className="text-xs font-bold text-gold">{t.me.admin}</span> : null}
      </div>
      {self ? <p className="text-sm text-muted">{t.admin.self}</p> : null}
      {!self ? (
        <>
          <div className="flex flex-wrap gap-2">
            {(["free", "plus", "pro"] as const).map((plan) => (
              <button
                key={plan}
                type="button"
                disabled={busy || row.plan === plan}
                onClick={() => void run({ plan })}
                className={cn(
                  "min-h-10 rounded-full px-3 text-sm font-semibold ring-1 ring-inset",
                  row.plan === plan ? "bg-gold-soft text-fg ring-gold/60" : "text-muted ring-[var(--border)]",
                )}
              >
                {t.plans[plan]}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={delta}
              onChange={(e) => setDelta(e.target.value)}
              inputMode="numeric"
              dir="ltr"
              className="field w-24 text-center"
              aria-label={t.admin.applyCredits}
            />
            <Button
              disabled={busy || !Number.isInteger(amount) || amount === 0}
              onClick={() => void run({ creditsDelta: amount })}
            >
              {t.admin.applyCredits}
            </Button>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void run({ makeAdmin: !row.admin })}
            className="self-start text-sm font-semibold text-muted hover:text-fg"
          >
            {row.admin ? t.admin.dropAdmin : t.admin.makeAdmin}
          </button>
        </>
      ) : null}
    </Card>
  );
}

export function Admin() {
  const { t, locale, latin } = useI18n();
  const { state, dispatch } = useApp();
  const { pop } = useNav();
  const me = useCurrentUser();
  const [tab, setTab] = useState<"overview" | "users" | "requests" | "hunt">("overview");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<ReviewRow[]>([]);

  function loadOverview() {
    void adminOverview()
      .then(setOverview)
      .catch(() => setOverview(null));
  }
  function loadUsers(query = q) {
    void listAdminUsers({ data: { q: query } })
      .then(setUsers)
      .catch(() => setUsers([]));
  }
  function loadReviews() {
    void listReviews()
      .then(setRows)
      .catch(() => setRows([]));
  }

  useEffect(() => {
    if (!state.admin) return;
    loadOverview();
    loadUsers("");
    loadReviews();
  }, [state.admin]);

  if (!state.admin) {
    return (
      <div className="flex flex-col gap-3">
        <PageHead title={t.admin.title} onBack={pop} />
        <p className="text-sm text-muted">{t.admin.need}</p>
      </div>
    );
  }

  async function decide(row: ReviewRow, accept: boolean) {
    const res = await decideReview({ data: { id: row.id, accept } }).catch(() => null);
    if (!res?.ok) {
      toast(t.admin.failed);
      return;
    }
    if (me?.id === res.userId) {
      dispatch({ type: "REVIEW_ORDER", id: row.id, accept, now: Date.now() });
      if (accept && res.plan) dispatch({ type: "SET_PLAN", plan: res.plan, planUntil: res.planUntil });
      if (accept && res.credits != null) dispatch({ type: "SET_CREDITS", credits: res.credits });
    }
    loadReviews();
    loadOverview();
  }

  const tabs = [
    ["overview", t.admin.overview],
    ["users", t.admin.users],
    ["requests", t.admin.requests],
    ["hunt", t.admin.huntQueue],
  ] as const;

  return (
    <div className="flex flex-col gap-4">
      <PageHead title={t.admin.title} onBack={pop} />
      <div className="grid grid-cols-2 gap-2">
        <Stat label={t.admin.statUsers} value={formatNumber(overview?.users ?? 0, locale, latin)} />
        <Stat
          label={t.admin.statPending}
          value={formatNumber(overview?.pending ?? 0, locale, latin)}
          onClick={() => setTab("requests")}
        />
        <Stat label={t.admin.statCredits} value={formatNumber(overview?.credits ?? 0, locale, latin)} />
        <Stat
          label={t.admin.statPlans}
          value={`${formatNumber(overview?.plus ?? 0, locale, latin)} / ${formatNumber(overview?.pro ?? 0, locale, latin)}`}
        />
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-pressed={tab === id}
            className={cn(
              "min-h-10 shrink-0 rounded-full px-4 text-sm font-medium ring-1 ring-inset",
              tab === id ? "bg-gold-soft text-fg ring-gold/60" : "text-muted ring-[var(--border)]",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted">
            {t.admin.statAnalyses}: {formatNumber(overview?.analyses ?? 0, locale, latin)}
          </p>
          <p className="text-sm font-bold">{t.admin.recent}</p>
          {(overview?.recent ?? []).map((row) => (
            <Card key={row.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold">{row.name || labelOf(row, t.admin.phoneUser)}</p>
                <p className="truncate text-xs text-muted">{labelOf(row, t.admin.phoneUser)}</p>
              </div>
              <p className="num shrink-0 text-sm text-gold">
                {t.plans[row.plan]} · {formatNumber(row.credits, locale, latin)}
              </p>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === "users" ? (
        <div className="flex flex-col gap-3">
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              loadUsers(e.target.value);
            }}
            placeholder={t.admin.search}
            className="field"
          />
          {users.length === 0 ? <EmptyState title={t.admin.emptyUsers} /> : null}
          {users.map((row) => (
            <UserRow key={row.id} row={row} self={me?.id === row.id} onChanged={() => { loadUsers(); loadOverview(); }} />
          ))}
        </div>
      ) : null}

      {tab === "requests" ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted">{t.admin.hint}</p>
          {rows.length === 0 ? <EmptyState title={t.admin.empty} /> : null}
          {rows.map((order) => (
            <Card key={order.id}>
              <p className="font-semibold">{order.productId}</p>
              <p className="num text-sm text-muted">
                {order.userId.slice(0, 8)} · {order.tracking} · {order.credits} {t.credits}
              </p>
              <p className="text-sm text-muted">{order.note || "—"}</p>
              <div className="mt-2 flex gap-2">
                <Button onClick={() => void decide(order, true)}>{t.admin.accept}</Button>
                <Button variant="danger" onClick={() => void decide(order, false)}>
                  {t.admin.reject}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === "hunt" ? <HuntQueue /> : null}
    </div>
  );
}
