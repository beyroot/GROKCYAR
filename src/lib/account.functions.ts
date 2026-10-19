import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import { applyCredit, type LedgerEntry } from "@/lib/engine";
import { asPlan, PLAN_RULES, type PlanId } from "@/lib/plans";

export type RemoteAccount = {
  fresh: boolean;
  plan: PlanId;
  planUntil: number | null;
  credits: number;
  xp: number;
  streak: number;
  lastCheckin: string | null;
  phoneHash: string | null;
  phoneLast4: string | null;
  experience: string | null;
  interest: string | null;
  risk: string | null;
  exchange: string | null;
  locale: "fa" | "en";
  theme: "dark" | "light";
  latinDigits: boolean;
  referralCode: string;
  referralApplied: boolean;
  paperCash: number;
  paperStart: number;
  watchlist: string[];
  analyses: { id: string; symbol: string; payload: string }[];
  journal: { id: string; text: string; at: number }[];
  alerts: { id: string; symbol: string; op: "above" | "below"; price: number }[];
  chat: { role: "user" | "yar"; text: string; at: number }[];
  positions: { id: string; symbol: string; qtyMicro: number; entryMicro: number; costMicro: number; openedAt: number }[];
  trades: { id: string; symbol: string; pnlMicro: number; at: number }[];
  orders: { id: string; productId: string; method: string; status: string; credits: number; tracking: string; note: string; at: number }[];
  lessons: Record<string, { done: boolean; score: number }>;
  holdings: { id: string; symbol: string; qty: number; costUsdt: number }[];
  ledger: LedgerEntry[];
  isAdmin: boolean;
};

const ArchiveInput = z.object({
  xp: z.number().int().min(0).max(1_000_000),
  streak: z.number().int().min(0).max(10_000),
  lastCheckin: z.string().max(20).nullable(),
  phoneHash: z.string().max(80).nullable(),
  phoneLast4: z.string().max(4).nullable(),
  experience: z.string().max(20).nullable(),
  interest: z.string().max(20).nullable(),
  risk: z.string().max(20).nullable(),
  exchange: z.string().max(40).nullable(),
  locale: z.enum(["fa", "en"]),
  theme: z.enum(["dark", "light"]),
  latinDigits: z.boolean(),
  referralCode: z.string().min(4).max(16),
  referralApplied: z.boolean(),
  paperCash: z.number().int().min(0),
  paperStart: z.number().int().min(0),
  watchlist: z.array(z.string().max(12)).max(20),
  analyses: z.array(z.object({ id: z.string().max(80), symbol: z.string().max(12), payload: z.string().max(4000) })).max(40),
  journal: z.array(z.object({ id: z.string().max(80), text: z.string().max(800), at: z.number() })).max(50),
  alerts: z.array(z.object({ id: z.string().max(80), symbol: z.string().max(12), op: z.enum(["above", "below"]), price: z.number() })).max(30),
  chat: z.array(z.object({ role: z.enum(["user", "yar"]), text: z.string().max(800), at: z.number() })).max(40),
  positions: z
    .array(
      z.object({
        id: z.string().max(80),
        symbol: z.string().max(12),
        qtyMicro: z.number().int(),
        entryMicro: z.number().int(),
        costMicro: z.number().int(),
        openedAt: z.number(),
      }),
    )
    .max(30),
  trades: z.array(z.object({ id: z.string().max(80), symbol: z.string().max(12), pnlMicro: z.number().int(), at: z.number() })).max(40),
  lessons: z.record(z.string().max(40), z.object({ done: z.boolean(), score: z.number().int() })),
  holdings: z.array(z.object({ id: z.string().max(80), symbol: z.string().max(12), qty: z.number(), costUsdt: z.number() })).max(30),
});

type Archive = z.infer<typeof ArchiveInput>;

async function db() {
  const { getSql } = await import("@/lib/db");
  return getSql();
}

function num(v: unknown): number {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : 0;
}

function str(v: unknown): string | null {
  return typeof v === "string" && v.length ? v : null;
}

export async function readPlan(userId: string): Promise<PlanId> {
  const sql = await db();
  const rows = await sql<{ plan: string; plan_until: string | null }>`
    select plan, plan_until from cy_accounts where user_id = ${userId}
  `;
  const row = rows[0];
  if (!row) return "free";
  if (row.plan_until && new Date(row.plan_until).getTime() < Date.now() && row.plan !== "free") return "free";
  return asPlan(row.plan);
}

export async function analysesToday(userId: string): Promise<number> {
  const sql = await db();
  const rows = await sql<{ n: number }>`
    select count(*) as n from cy_analyses
    where user_id = ${userId} and created_at > now() - interval '24 hours'
  `;
  return num(rows[0]?.n);
}

async function logEvent(userId: string, kind: string, payload: unknown) {
  const sql = await db();
  const body = JSON.stringify(payload).slice(0, 4000);
  await sql`insert into cy_events (user_id, kind, payload) values (${userId}, ${kind}, ${body})`;
}

async function load(userId: string, fresh: boolean): Promise<RemoteAccount> {
  await ensureAdminCols();
  const sql = await db();
  const accounts = await sql<Record<string, unknown>>`select * from cy_accounts where user_id = ${userId}`;
  const account = accounts[0] ?? {};
  const watch = await sql<{ symbol: string }>`select symbol from cy_watch where user_id = ${userId}`;
  const analyses = await sql<{ id: string; symbol: string; payload: string }>`
    select id, symbol, payload from cy_analyses where user_id = ${userId} order by created_at desc limit 40
  `;
  const journal = await sql<{ id: string; body: string; at_ms: number }>`
    select id, body, at_ms from cy_journal where user_id = ${userId} order by at_ms desc limit 50
  `;
  const alerts = await sql<{ id: string; symbol: string; op: string; price: number }>`
    select id, symbol, op, price from cy_alerts where user_id = ${userId}
  `;
  const chat = await sql<{ role: string; body: string; at_ms: number }>`
    select role, body, at_ms from cy_chat where user_id = ${userId} order by id desc limit 40
  `;
  const positions = await sql<Record<string, unknown>>`select * from cy_positions where user_id = ${userId}`;
  const trades = await sql<Record<string, unknown>>`select * from cy_trades where user_id = ${userId} order by at_ms desc limit 40`;
  const orders = await sql<Record<string, unknown>>`select * from cy_orders where user_id = ${userId} order by at_ms desc limit 30`;
  const lessons = await sql<{ lesson_id: string; score: number }>`select lesson_id, score from cy_lessons where user_id = ${userId}`;
  const holdings = await sql<Record<string, unknown>>`select * from cy_holdings where user_id = ${userId}`;
  const ledger = await sql<Record<string, unknown>>`
    select * from cy_ledger where user_id = ${userId} order by at_ms desc limit 40
  `;
  const lessonMap: RemoteAccount["lessons"] = {};
  for (const lesson of lessons) lessonMap[lesson.lesson_id] = { done: true, score: num(lesson.score) };
  const until = account.plan_until ? new Date(String(account.plan_until)).getTime() : null;
  return {
    fresh,
    plan: until && until < Date.now() ? "free" : asPlan(account.plan),
    planUntil: until,
    credits: num(account.credits ?? 3),
    xp: num(account.xp),
    streak: num(account.streak),
    lastCheckin: str(account.last_checkin),
    phoneHash: str(account.phone_hash),
    phoneLast4: str(account.phone_last4),
    experience: str(account.experience),
    interest: str(account.interest),
    risk: str(account.risk),
    exchange: str(account.exchange),
    locale: account.locale === "en" ? "en" : "fa",
    theme: account.theme === "light" ? "light" : "dark",
    latinDigits: account.latin_digits !== false,
    referralCode: str(account.referral_code) ?? "CY7K2M",
    referralApplied: Boolean(account.referral_applied),
    paperCash: num(account.paper_cash ?? 1_000_000_000),
    paperStart: num(account.paper_start ?? 1_000_000_000),
    watchlist: watch.map((row) => row.symbol),
    analyses,
    journal: journal.map((row) => ({ id: row.id, text: row.body, at: num(row.at_ms) })),
    alerts: alerts
      .filter((row) => row.op === "above" || row.op === "below")
      .map((row) => ({ id: row.id, symbol: row.symbol, op: row.op as "above" | "below", price: num(row.price) })),
    chat: chat
      .reverse()
      .filter((row) => row.role === "user" || row.role === "yar")
      .map((row) => ({ role: row.role as "user" | "yar", text: row.body, at: num(row.at_ms) })),
    positions: positions.map((row) => ({
      id: String(row.id),
      symbol: String(row.symbol),
      qtyMicro: num(row.qty_micro),
      entryMicro: num(row.entry_micro),
      costMicro: num(row.cost_micro),
      openedAt: num(row.opened_at),
    })),
    trades: trades.map((row) => ({
      id: String(row.id),
      symbol: String(row.symbol),
      pnlMicro: num(row.pnl_micro),
      at: num(row.at_ms),
    })),
    orders: orders.map((row) => ({
      id: String(row.id),
      productId: String(row.product_id),
      method: String(row.method),
      status: String(row.status),
      credits: num(row.credits),
      tracking: String(row.tracking ?? ""),
      note: String(row.note ?? ""),
      at: num(row.at_ms),
    })),
    lessons: lessonMap,
    holdings: holdings.map((row) => ({
      id: String(row.id),
      symbol: String(row.symbol),
      qty: num(row.qty),
      costUsdt: num(row.cost_usdt),
    })),
    ledger: ledger
      .reverse()
      .map((row) => ({
        id: String(row.id),
        delta: num(row.delta),
        balanceAfter: num(row.balance_after),
        reason: String(row.reason),
        idempotencyKey: String(row.idempotency_key),
        at: num(row.at_ms),
      })),
    isAdmin: Boolean(account.is_admin),
  };
}

export const loadAccount = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<RemoteAccount> => {
    const sql = await db();
    const existing = await sql<{ user_id: string }>`select user_id from cy_accounts where user_id = ${context.userId}`;
    if (!existing.length) {
      const code = `CY${context.userId.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase() || "7K2M"}`;
      await sql`
        insert into cy_accounts (user_id, referral_code) values (${context.userId}, ${code})
        on conflict (user_id) do nothing
      `;
      await sql`
        insert into cy_ledger (id, user_id, delta, balance_after, reason, idempotency_key, at_ms)
        values (${`led_welcome_${context.userId}`}, ${context.userId}, 3, 3, 'welcome', 'welcome', ${Date.now()})
        on conflict (user_id, idempotency_key) do nothing
      `;
      await logEvent(context.userId, "account_open", { plan: "free" });
      return load(context.userId, true);
    }
    return load(context.userId, false);
  });

export const archiveAccount = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = ArchiveInput.safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => {
    const userId = context.userId;
    const sql = await db();
    await sql`
      insert into cy_accounts (user_id, referral_code)
      values (${userId}, ${data.referralCode})
      on conflict (user_id) do nothing
    `;
    await sql`
      update cy_accounts set
        xp = ${data.xp},
        streak = ${data.streak},
        last_checkin = ${data.lastCheckin},
        phone_hash = ${data.phoneHash},
        phone_last4 = ${data.phoneLast4},
        experience = ${data.experience},
        interest = ${data.interest},
        risk = ${data.risk},
        exchange = ${data.exchange},
        locale = ${data.locale},
        theme = ${data.theme},
        latin_digits = ${data.latinDigits},
        referral_code = ${data.referralCode},
        referral_applied = ${data.referralApplied},
        paper_cash = ${data.paperCash},
        paper_start = ${data.paperStart},
        updated_at = now()
      where user_id = ${userId}
    `;
    await replaceChildren(userId, data);
    await logEvent(userId, "archive", { xp: data.xp, journal: data.journal.length, analyses: data.analyses.length });
    return { ok: true as const };
  });

async function replaceChildren(userId: string, data: Archive) {
  const sql = await db();
  await sql`delete from cy_watch where user_id = ${userId}`;
  await sql`delete from cy_analyses where user_id = ${userId}`;
  await sql`delete from cy_journal where user_id = ${userId}`;
  await sql`delete from cy_alerts where user_id = ${userId}`;
  await sql`delete from cy_chat where user_id = ${userId}`;
  await sql`delete from cy_positions where user_id = ${userId}`;
  await sql`delete from cy_trades where user_id = ${userId}`;
  await sql`delete from cy_lessons where user_id = ${userId}`;
  await sql`delete from cy_holdings where user_id = ${userId}`;
  for (const symbol of data.watchlist) {
    await sql`insert into cy_watch (user_id, symbol) values (${userId}, ${symbol}) on conflict do nothing`;
  }
  for (const row of data.analyses) {
    await sql`
      insert into cy_analyses (id, user_id, symbol, payload) values (${row.id}, ${userId}, ${row.symbol}, ${row.payload})
      on conflict (id) do nothing
    `;
  }
  for (const row of data.journal) {
    await sql`insert into cy_journal (id, user_id, body, at_ms) values (${row.id}, ${userId}, ${row.text}, ${row.at}) on conflict (id) do nothing`;
  }
  for (const row of data.alerts) {
    await sql`insert into cy_alerts (id, user_id, symbol, op, price) values (${row.id}, ${userId}, ${row.symbol}, ${row.op}, ${row.price}) on conflict (id) do nothing`;
  }
  for (const row of data.chat) {
    await sql`insert into cy_chat (user_id, role, body, at_ms) values (${userId}, ${row.role}, ${row.text}, ${row.at})`;
  }
  for (const row of data.positions) {
    await sql`
      insert into cy_positions (id, user_id, symbol, qty_micro, entry_micro, cost_micro, opened_at)
      values (${row.id}, ${userId}, ${row.symbol}, ${row.qtyMicro}, ${row.entryMicro}, ${row.costMicro}, ${row.openedAt})
      on conflict (id) do nothing
    `;
  }
  for (const row of data.trades) {
    await sql`
      insert into cy_trades (id, user_id, symbol, pnl_micro, at_ms)
      values (${row.id}, ${userId}, ${row.symbol}, ${row.pnlMicro}, ${row.at})
      on conflict (id) do nothing
    `;
  }
  for (const [id, lesson] of Object.entries(data.lessons)) {
    await sql`
      insert into cy_lessons (user_id, lesson_id, score) values (${userId}, ${id}, ${lesson.score})
      on conflict (user_id, lesson_id) do update set score = excluded.score
    `;
  }
  for (const row of data.holdings) {
    await sql`
      insert into cy_holdings (id, user_id, symbol, qty, cost_usdt)
      values (${row.id}, ${userId}, ${row.symbol}, ${row.qty}, ${row.costUsdt})
      on conflict (id) do nothing
    `;
  }
}

async function mutateCredits(userId: string, delta: number, reason: string, key: string) {
  const sql = await db();
  const rows = await sql<{ credits: number }>`select credits from cy_accounts where user_id = ${userId}`;
  const balance = num(rows[0]?.credits);
  const entries = await sql<{ idempotency_key: string }>`select idempotency_key from cy_ledger where user_id = ${userId}`;
  const led = applyCredit({
    balance,
    entries: entries.map((row) => ({
      id: row.idempotency_key,
      delta: 0,
      balanceAfter: balance,
      reason,
      idempotencyKey: row.idempotency_key,
      at: 0,
    })),
    delta,
    reason,
    idempotencyKey: key,
    now: Date.now(),
  });
  if (!led.ok) return { ok: false as const, error: "CREDITS" as const, credits: balance };
  if (led.applied) {
    const entry = led.entries[led.entries.length - 1];
    await sql`update cy_accounts set credits = ${led.balance}, updated_at = now() where user_id = ${userId}`;
    await sql`
      insert into cy_ledger (id, user_id, delta, balance_after, reason, idempotency_key, at_ms)
      values (${entry.id}, ${userId}, ${entry.delta}, ${entry.balanceAfter}, ${entry.reason}, ${entry.idempotencyKey}, ${entry.at})
      on conflict (user_id, idempotency_key) do nothing
    `;
    await logEvent(userId, reason, { delta, key });
  }
  return { ok: true as const, credits: led.balance, applied: led.applied };
}

export const adjustCredits = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z
      .object({
        delta: z.number().int().min(-20).max(20),
        reason: z.enum(["spend", "refund"]),
        key: z.string().min(4).max(80),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    if (parsed.data.reason === "spend" && parsed.data.delta >= 0) throw new Error("VALIDATION");
    if (parsed.data.reason === "refund" && parsed.data.delta <= 0) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => mutateCredits(context.userId, data.delta, data.reason, data.key));

async function ensureAdminCols() {
  const sql = await db();
  await sql`alter table cy_accounts add column if not exists is_admin boolean not null default false`;
  await sql`alter table cy_accounts add column if not exists header_streak integer not null default 0`;
  await sql`alter table cy_accounts add column if not exists header_at bigint not null default 0`;
}

export const tapHeader = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await ensureAdminCols();
    const sql = await db();
    const userId = context.userId;
    await sql`
      insert into cy_accounts (user_id, referral_code) values (${userId}, ${"CY7K2M"})
      on conflict (user_id) do nothing
    `;
    const rows = await sql<{ header_streak: number; header_at: number; is_admin: boolean }>`
      select header_streak, header_at, is_admin from cy_accounts where user_id = ${userId}
    `;
    const row = rows[0];
    if (row?.is_admin) return { admin: true, streak: 5 };
    const now = Date.now();
    const updated = await sql<{ header_streak: number; is_admin: boolean }>`
      update cy_accounts
      set
        header_streak = case when ${now} - header_at < 2800 then header_streak + 1 else 1 end,
        header_at = ${now},
        is_admin = is_admin or (case when ${now} - header_at < 2800 then header_streak + 1 else 1 end) >= 5,
        updated_at = now()
      where user_id = ${userId}
      returning header_streak, is_admin
    `;
    const next = updated[0];
    return { admin: Boolean(next?.is_admin), streak: num(next?.header_streak) };
  });

export const requestMembership = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z.object({ plan: z.enum(["plus", "pro"]) }).safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => {
    const sql = await db();
    const id = `sub_${Date.now()}`;
    const tracking = id.slice(-6).toUpperCase();
    await sql`
      insert into cy_orders (id, user_id, product_id, method, status, credits, tracking, note, at_ms)
      values (${id}, ${context.userId}, ${data.plan}, 'plan', 'pending_review', 0, ${tracking}, 'membership request', ${Date.now()})
    `;
    await logEvent(context.userId, "plan-request", { plan: data.plan, id });
    return { ok: true as const, id, tracking, plan: data.plan };
  });

export const requestOrder = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z
      .object({
        productId: z.string().min(2).max(24),
        method: z.enum(["stars", "card", "usdt"]),
        credits: z.number().int().min(0).max(500),
        note: z.string().max(80),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => {
    const packs: Record<string, number> = { c10: 10, c30: 33, c100: 115, pro: 0, referral: 5 };
    const credits = packs[data.productId];
    if (credits == null) throw new Error("VALIDATION");
    const sql = await db();
    const id = `o_${Date.now()}`;
    const tracking = id.slice(-6).toUpperCase();
    await sql`
      insert into cy_orders (id, user_id, product_id, method, status, credits, tracking, note, at_ms)
      values (${id}, ${context.userId}, ${data.productId}, ${data.method}, 'pending_review', ${credits}, ${tracking}, ${data.note}, ${Date.now()})
    `;
    return { ok: true as const, id, tracking, credits };
  });

export type ReviewRow = {
  id: string;
  userId: string;
  productId: string;
  method: string;
  credits: number;
  tracking: string;
  note: string;
  at: number;
};

export const listReviews = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<ReviewRow[]> => {
    await ensureAdminCols();
    const sql = await db();
    const gate = await sql<{ is_admin: boolean }>`select is_admin from cy_accounts where user_id = ${context.userId}`;
    if (!gate[0]?.is_admin) return [];
    const rows = await sql<Record<string, unknown>>`
      select id, user_id, product_id, method, credits, tracking, note, at_ms
      from cy_orders where status = 'pending_review' order by at_ms asc limit 40
    `;
    return rows.map((row) => ({
      id: String(row.id),
      userId: String(row.user_id),
      productId: String(row.product_id),
      method: String(row.method),
      credits: num(row.credits),
      tracking: String(row.tracking ?? ""),
      note: String(row.note ?? ""),
      at: num(row.at_ms),
    }));
  });

export const decideReview = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z.object({ id: z.string().min(3).max(80), accept: z.boolean() }).safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => {
    await ensureAdminCols();
    const sql = await db();
    const gate = await sql<{ is_admin: boolean }>`select is_admin from cy_accounts where user_id = ${context.userId}`;
    if (!gate[0]?.is_admin) return { ok: false as const, error: "ADMIN" as const };
    const rows = await sql<Record<string, unknown>>`
      select id, user_id, product_id, credits, status from cy_orders where id = ${data.id}
    `;
    const order = rows[0];
    if (!order || String(order.status) !== "pending_review") return { ok: false as const, error: "MISSING" as const };
    const owner = String(order.user_id);
    const product = String(order.product_id);
    const status = data.accept ? "paid" : "rejected";
    await sql`update cy_orders set status = ${status} where id = ${data.id}`;
    let plan: PlanId | null = null;
    let planUntil: number | null = null;
    let credits: number | null = null;
    if (data.accept && (product === "plus" || product === "pro")) {
      plan = product;
      planUntil = Date.now() + 30 * 24 * 60 * 60 * 1000;
      const until = new Date(planUntil).toISOString();
      await sql`
        update cy_accounts set plan = ${plan}, plan_until = ${until}, updated_at = now() where user_id = ${owner}
      `;
    }
    const grant = num(order.credits);
    if (data.accept && grant > 0) {
      const led = await mutateCredits(owner, grant, "purchase", `order:${data.id}`);
      credits = led.credits;
    }
    await logEvent(context.userId, "review", { id: data.id, accept: data.accept, owner });
    return { ok: true as const, userId: owner, plan, planUntil, credits };
  });

export const subscribePlan = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z.object({ plan: z.enum(["plus", "pro"]) }).safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => {
    const sql = await db();
    const id = `sub_${Date.now()}`;
    const tracking = id.slice(-6).toUpperCase();
    await sql`
      insert into cy_orders (id, user_id, product_id, method, status, credits, tracking, note, at_ms)
      values (${id}, ${context.userId}, ${data.plan}, 'plan', 'pending_review', 0, ${tracking}, 'membership request', ${Date.now()})
    `;
    return { ok: true as const, pending: true as const, id, tracking, plan: data.plan };
  });

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  plan: PlanId;
  credits: number;
  xp: number;
  phoneLast4: string | null;
  referral: string;
  admin: boolean;
  createdAt: number | null;
};

export type AdminOverview = {
  users: number;
  pending: number;
  credits: number;
  plus: number;
  pro: number;
  analyses: number;
  recent: AdminUser[];
};

async function requireAdmin(userId: string) {
  await ensureAdminCols();
  const sql = await db();
  const gate = await sql<{ is_admin: boolean }>`select is_admin from cy_accounts where user_id = ${userId}`;
  if (!gate[0]?.is_admin) return null;
  return sql;
}

function mapAdminUser(row: Record<string, unknown>): AdminUser {
  const created = row.created_at == null ? null : new Date(String(row.created_at)).getTime();
  return {
    id: String(row.user_id),
    name: String(row.name ?? ""),
    email: String(row.email ?? ""),
    plan: asPlan(row.plan),
    credits: num(row.credits),
    xp: num(row.xp),
    phoneLast4: row.phone_last4 ? String(row.phone_last4) : null,
    referral: String(row.referral_code ?? ""),
    admin: Boolean(row.is_admin),
    createdAt: created != null && Number.isFinite(created) ? created : null,
  };
}

export const adminOverview = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<AdminOverview | null> => {
    const sql = await requireAdmin(context.userId);
    if (!sql) return null;
    const [users, pending, credits, plus, pro, analyses, recentRows] = await Promise.all([
      sql<{ n: number }>`select count(*) as n from cy_accounts`,
      sql<{ n: number }>`select count(*) as n from cy_orders where status = 'pending_review'`,
      sql<{ n: number }>`select coalesce(sum(credits), 0) as n from cy_accounts`,
      sql<{ n: number }>`select count(*) as n from cy_accounts where plan = 'plus' and (plan_until is null or plan_until > now())`,
      sql<{ n: number }>`select count(*) as n from cy_accounts where plan = 'pro' and (plan_until is null or plan_until > now())`,
      sql<{ n: number }>`select count(*) as n from cy_analyses`,
      sql<Record<string, unknown>>`
        select a.user_id, a.plan, a.credits, a.xp, a.phone_last4, a.referral_code, a.is_admin,
               u.name, u.email, u."createdAt" as created_at
        from cy_accounts a
        left join "user" u on u.id = a.user_id
        order by u."createdAt" desc nulls last
        limit 6
      `,
    ]);
    return {
      users: num(users[0]?.n),
      pending: num(pending[0]?.n),
      credits: num(credits[0]?.n),
      plus: num(plus[0]?.n),
      pro: num(pro[0]?.n),
      analyses: num(analyses[0]?.n),
      recent: recentRows.map(mapAdminUser),
    };
  });

export const listAdminUsers = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z.object({ q: z.string().max(40) }).safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }): Promise<AdminUser[]> => {
    const sql = await requireAdmin(context.userId);
    if (!sql) return [];
    const q = data.q.trim();
    const rows = q
      ? await sql<Record<string, unknown>>`
          select a.user_id, a.plan, a.credits, a.xp, a.phone_last4, a.referral_code, a.is_admin,
                 u.name, u.email, u."createdAt" as created_at
          from cy_accounts a
          left join "user" u on u.id = a.user_id
          where a.user_id ilike ${"%" + q.replace(/[%_]/g, "") + "%"}
             or coalesce(u.email, '') ilike ${"%" + q.replace(/[%_]/g, "") + "%"}
             or coalesce(u.name, '') ilike ${"%" + q.replace(/[%_]/g, "") + "%"}
             or a.referral_code ilike ${"%" + q.replace(/[%_]/g, "") + "%"}
             or coalesce(a.phone_last4, '') = ${q.slice(0, 4)}
          order by a.updated_at desc
          limit 40
        `
      : await sql<Record<string, unknown>>`
          select a.user_id, a.plan, a.credits, a.xp, a.phone_last4, a.referral_code, a.is_admin,
                 u.name, u.email, u."createdAt" as created_at
          from cy_accounts a
          left join "user" u on u.id = a.user_id
          order by a.updated_at desc
          limit 40
        `;
    return rows.map(mapAdminUser);
  });

export const adminUpdateUser = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z
      .object({
        userId: z.string().min(1).max(80),
        creditsDelta: z.number().int().min(-500).max(500).optional(),
        plan: z.enum(["free", "plus", "pro"]).optional(),
        makeAdmin: z.boolean().optional(),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    const data = parsed.data;
    if (data.creditsDelta == null && data.plan == null && data.makeAdmin == null) throw new Error("VALIDATION");
    if (data.creditsDelta === 0) throw new Error("VALIDATION");
    return data;
  })
  .handler(async ({ context, data }) => {
    const sql = await requireAdmin(context.userId);
    if (!sql) return { ok: false as const, error: "ADMIN" as const };
    if (data.userId === context.userId) return { ok: false as const, error: "SELF" as const };
    const found = await sql<{ user_id: string }>`select user_id from cy_accounts where user_id = ${data.userId}`;
    if (!found.length) return { ok: false as const, error: "MISSING" as const };
    let credits: number | null = null;
    if (data.creditsDelta != null) {
      const led = await mutateCredits(data.userId, data.creditsDelta, "admin_adjust", `admin:${context.userId}:${data.userId}:${Date.now()}`);
      if (!led.ok) return { ok: false as const, error: "CREDITS" as const };
      credits = led.credits;
    }
    if (data.plan) {
      if (data.plan === "free") {
        await sql`update cy_accounts set plan = 'free', plan_until = null, updated_at = now() where user_id = ${data.userId}`;
      } else {
        const until = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
        await sql`
          update cy_accounts set plan = ${data.plan}, plan_until = ${until}, updated_at = now() where user_id = ${data.userId}
        `;
      }
    }
    if (data.makeAdmin != null) {
      await sql`update cy_accounts set is_admin = ${data.makeAdmin}, updated_at = now() where user_id = ${data.userId}`;
    }
    await logEvent(context.userId, "admin-update", {
      target: data.userId,
      creditsDelta: data.creditsDelta ?? null,
      plan: data.plan ?? null,
      makeAdmin: data.makeAdmin ?? null,
    });
    return { ok: true as const, credits, plan: data.plan ?? null };
  });

export function planAllowsSymbol(plan: PlanId, symbol: string, symbols: readonly string[]): boolean {
  const index = symbols.indexOf(symbol);
  if (index < 0) return false;
  return index < PLAN_RULES[plan].market;
}
