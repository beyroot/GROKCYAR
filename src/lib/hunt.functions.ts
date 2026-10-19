import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import {
  drillKind,
  dueDay,
  emptyHunt,
  gradeDraft,
  reviewDrill,
  sanitizeHunt,
  startHunt,
  type HuntDrill,
  type HuntProgress,
} from "@/lib/hunt";

async function db() {
  const { getSql } = await import("@/lib/db");
  return getSql();
}

const DrillInput = z.object({
  day: z.number().int().min(1).max(400),
  kind: z.enum(["size", "invalidation", "paper", "wait", "review"]),
  text: z.string().max(600),
  at: z.number().int(),
  status: z.enum(["pending", "redo", "accepted"]),
  yar: z.string().max(240),
  note: z.string().max(180),
});

const ProgressInput = z.object({
  startedAt: z.number().int().nullable(),
  acceptedThrough: z.number().int().min(0).max(400),
  drills: z.array(DrillInput).max(120),
  locale: z.enum(["fa", "en"]).optional(),
});

async function readHunt(userId: string): Promise<HuntProgress> {
  const sql = await db();
  const rows = await sql<{ started_at: number | null; accepted_through: number; drills: string }>`
    select started_at, accepted_through, drills from cy_hunt where user_id = ${userId}
  `;
  const row = rows[0];
  if (!row) return emptyHunt();
  let drills: unknown = [];
  try {
    drills = JSON.parse(row.drills);
  } catch {
    drills = [];
  }
  return sanitizeHunt({
    startedAt: row.started_at == null ? null : Number(row.started_at),
    acceptedThrough: Number(row.accepted_through),
    drills,
  });
}

async function writeHunt(userId: string, progress: HuntProgress) {
  const sql = await db();
  const drills = JSON.stringify(progress.drills);
  await sql`
    insert into cy_hunt (user_id, started_at, accepted_through, drills)
    values (${userId}, ${progress.startedAt}, ${progress.acceptedThrough}, ${drills})
    on conflict (user_id) do update set
      started_at = excluded.started_at,
      accepted_through = excluded.accepted_through,
      drills = excluded.drills,
      updated_at = now()
  `;
}

function applyStudent(server: HuntProgress, client: HuntProgress, locale: "fa" | "en", now: number): HuntProgress {
  let next = server.startedAt ? server : startHunt(server, client.startedAt ?? now);
  const day = dueDay(next, now);
  if (day == null) return next;
  const incoming = client.drills.find((drill) => drill.day === day && drill.status !== "accepted");
  if (!incoming) return next;
  const existing = next.drills.find((drill) => drill.day === day);
  if (existing?.status === "pending" || existing?.status === "accepted") return next;
  const kind = drillKind(day);
  const grade = gradeDraft(kind, incoming.text);
  const drill: HuntDrill = {
    day,
    kind,
    text: incoming.text.trim().slice(0, 600),
    at: now,
    status: grade.ok ? "pending" : "redo",
    yar: locale === "en" ? grade.yarEn : grade.yarFa,
    note: existing?.note ?? "",
  };
  return { ...next, drills: [drill, ...next.drills.filter((row) => row.day !== day)].slice(0, 120) };
}

export const loadHunt = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => readHunt(context.userId));

export const saveHunt = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = ProgressInput.safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => {
    const server = await readHunt(context.userId);
    const client = sanitizeHunt(data);
    const next = applyStudent(server, client, data.locale ?? "fa", Date.now());
    await writeHunt(context.userId, next);
    return next;
  });

export type HuntQueueRow = {
  userId: string;
  name: string;
  email: string;
  startedAt: number;
  acceptedThrough: number;
  day: number | null;
  status: "none" | "pending" | "redo" | "rest";
  text: string;
  yar: string;
};

export const listHuntQueue = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<HuntQueueRow[]> => {
    const sql = await db();
    const gate = await sql<{ is_admin: boolean }>`select is_admin from cy_accounts where user_id = ${context.userId}`;
    if (!gate[0]?.is_admin) return [];
    const rows = await sql<{ user_id: string; name: string | null; email: string | null; started_at: number | null; accepted_through: number; drills: string }>`
      select h.user_id, u.name, u.email, h.started_at, h.accepted_through, h.drills
      from cy_hunt h
      left join "user" u on u.id = h.user_id
      where h.started_at is not null
      order by h.updated_at desc
      limit 40
    `;
    const now = Date.now();
    return rows.flatMap((row) => {
      let parsed: unknown = [];
      try {
        parsed = JSON.parse(row.drills);
      } catch {
        parsed = [];
      }
      const progress = sanitizeHunt({
        startedAt: row.started_at == null ? null : Number(row.started_at),
        acceptedThrough: Number(row.accepted_through),
        drills: parsed,
      });
      if (!progress.startedAt) return [];
      const day = dueDay(progress, now);
      const open = day == null ? null : progress.drills.find((drill) => drill.day === day);
      const status = day == null ? "rest" : open?.status === "pending" || open?.status === "redo" ? open.status : "none";
      return [
        {
          userId: String(row.user_id),
          name: String(row.name ?? ""),
          email: String(row.email ?? ""),
          startedAt: progress.startedAt,
          acceptedThrough: progress.acceptedThrough,
          day,
          status,
          text: open?.text ?? "",
          yar: open?.yar ?? "",
        },
      ];
    });
  });

export const reviewHunt = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const parsed = z
      .object({
        userId: z.string().min(1).max(80),
        day: z.number().int().min(1).max(400),
        accept: z.boolean(),
        note: z.string().max(180),
      })
      .safeParse(input);
    if (!parsed.success) throw new Error("VALIDATION");
    return parsed.data;
  })
  .handler(async ({ context, data }) => {
    const sql = await db();
    const gate = await sql<{ is_admin: boolean }>`select is_admin from cy_accounts where user_id = ${context.userId}`;
    if (!gate[0]?.is_admin) return { ok: false as const, error: "ADMIN" as const };
    if (data.userId === context.userId) return { ok: false as const, error: "SELF" as const };
    const progress = await readHunt(data.userId);
    const next = reviewDrill(progress, data.day, data.accept, data.note);
    if ("error" in next) return { ok: false as const, error: "MISSING" as const };
    await writeHunt(data.userId, next);
    return { ok: true as const };
  });
