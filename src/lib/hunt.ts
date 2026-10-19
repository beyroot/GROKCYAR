export const HUNT_DAYS = 90;
export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export type HuntKind = "size" | "invalidation" | "paper" | "wait" | "review";
export type HuntStatus = "pending" | "redo" | "accepted";

export type HuntDrill = {
  day: number;
  kind: HuntKind;
  text: string;
  at: number;
  status: HuntStatus;
  yar: string;
  note: string;
};

export type HuntProgress = {
  startedAt: number | null;
  acceptedThrough: number;
  drills: HuntDrill[];
};

export function emptyHunt(): HuntProgress {
  return { startedAt: null, acceptedThrough: 0, drills: [] };
}

export function drillKind(day: number): HuntKind {
  if (day > HUNT_DAYS || day % 7 === 0) return "review";
  return (["size", "invalidation", "paper", "wait"] as const)[(day - 1) % 4];
}

/** The only day that can be submitted. Null means the next review is not due yet. */
export function dueDay(progress: HuntProgress, now: number): number | null {
  if (!progress.startedAt) return null;
  const next = progress.acceptedThrough + 1;
  if (next <= HUNT_DAYS) return next;
  const last = [...progress.drills].reverse().find((drill) => drill.status === "accepted");
  const lastAt = last?.at ?? progress.startedAt;
  if (now - lastAt >= WEEK_MS) return next;
  return null;
}

function hasDigit(text: string): boolean {
  return /[0-9۰-۹٠-٩]/.test(text);
}

export function gradeDraft(kind: HuntKind, text: string): { ok: boolean; yarFa: string; yarEn: string } {
  const body = text.trim();
  if (body.length < 25) {
    return {
      ok: false,
      yarFa: "کوتاه است. همان قانون را با عدد یا دلیل مشخص دوباره بنویس.",
      yarEn: "Too short. Write the same rule again with a number or a clear reason.",
    };
  }
  if (kind === "size" && !hasDigit(body)) {
    return {
      ok: false,
      yarFa: "اندازه بدون عدد تمرین نیست. ریسک و اندازه را با رقم بنویس.",
      yarEn: "Size without a number is not a drill. Write the risk and the size in digits.",
    };
  }
  if (kind === "invalidation" && !hasDigit(body) && !/اگر|if\b/i.test(body)) {
    return {
      ok: false,
      yarFa: "شرط ابطال باید یک قیمت یا یک «اگر» داشته باشد.",
      yarEn: "Invalidation needs a price or an if.",
    };
  }
  if (kind === "paper" && !/[A-Za-z]{2,}/.test(body)) {
    return {
      ok: false,
      yarFa: "نماد را با حروف بنویس، مثلاً BTC، و بگو چرا این اندازه.",
      yarEn: "Name the symbol in letters, such as BTC, and say why that size.",
    };
  }
  return {
    ok: true,
    yarFa: "شکل تمرین درست است. تا مربی قبول کند، روز بعد بسته می‌ماند.",
    yarEn: "The drill is in shape. The next day stays locked until the coach accepts it.",
  };
}

export function startHunt(progress: HuntProgress, now: number): HuntProgress {
  if (progress.startedAt) return progress;
  return { ...progress, startedAt: now };
}

export function submitDrill(
  progress: HuntProgress,
  text: string,
  now: number,
  locale: "fa" | "en",
): HuntProgress | { error: "closed" | "waiting" } {
  const day = dueDay(progress, now);
  if (day == null) return { error: "closed" };
  const existing = progress.drills.find((drill) => drill.day === day);
  if (existing?.status === "pending") return { error: "waiting" };
  if (existing?.status === "accepted") return { error: "closed" };
  const kind = drillKind(day);
  const grade = gradeDraft(kind, text);
  const drill: HuntDrill = {
    day,
    kind,
    text: text.trim().slice(0, 600),
    at: now,
    status: grade.ok ? "pending" : "redo",
    yar: locale === "en" ? grade.yarEn : grade.yarFa,
    note: existing?.note ?? "",
  };
  return {
    ...progress,
    drills: [drill, ...progress.drills.filter((row) => row.day !== day)].slice(0, 120),
  };
}

export function reviewDrill(
  progress: HuntProgress,
  day: number,
  accept: boolean,
  note: string,
): HuntProgress | { error: "missing" | "skip" } {
  const drill = progress.drills.find((row) => row.day === day);
  if (!drill || drill.status === "accepted") return { error: "missing" };
  if (accept && day !== progress.acceptedThrough + 1) return { error: "skip" };
  const next: HuntDrill = {
    ...drill,
    status: accept ? "accepted" : "redo",
    note: note.trim().slice(0, 180),
  };
  return {
    ...progress,
    acceptedThrough: accept ? day : progress.acceptedThrough,
    drills: progress.drills.map((row) => (row.day === day ? next : row)),
  };
}

export function sanitizeHunt(input: unknown): HuntProgress {
  const base = emptyHunt();
  if (!input || typeof input !== "object") return base;
  const raw = input as Partial<HuntProgress>;
  const drills = Array.isArray(raw.drills)
    ? raw.drills.flatMap((row) => {
        if (!row || typeof row !== "object") return [];
        const drill = row as Partial<HuntDrill>;
        const day = Number(drill.day);
        if (!Number.isInteger(day) || day < 1 || day > 400) return [];
        const status: HuntStatus = drill.status === "accepted" || drill.status === "redo" || drill.status === "pending" ? drill.status : "pending";
        return [
          {
            day,
            kind: drillKind(day),
            text: String(drill.text ?? "").slice(0, 600),
            at: Number(drill.at) || 0,
            status,
            yar: String(drill.yar ?? "").slice(0, 240),
            note: String(drill.note ?? "").slice(0, 180),
          } satisfies HuntDrill,
        ];
      })
    : [];
  return {
    startedAt: typeof raw.startedAt === "number" ? raw.startedAt : null,
    acceptedThrough: Number.isInteger(raw.acceptedThrough) ? Math.max(0, Math.min(400, raw.acceptedThrough as number)) : 0,
    drills: drills.slice(0, 120),
  };
}
