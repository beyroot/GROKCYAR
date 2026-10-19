import { IconLock, IconStar } from "@/components/icons";
import { Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import { levelOf, LEVELS } from "@/lib/games";
import { useGames } from "@/lib/games-store";
import { useI18n } from "@/lib/i18n";
import { LESSONS } from "@/lib/academy";
import { useApp } from "@/lib/store";

const BADGES: { id: string; fa: string; en: string }[] = [
  { id: "first-analysis", fa: "اولین تحلیل", en: "First analysis" },
  { id: "first-lesson", fa: "اولین درس", en: "First lesson" },
  { id: "scholar", fa: "۵ درس", en: "Five lessons" },
  { id: "graduate", fa: "همهٔ درس‌ها", en: "All lessons" },
  { id: "streak-3", fa: "۳ روز پیاپی", en: "3-day streak" },
  { id: "first-practice", fa: "اولین تمرین", en: "First practice" },
  { id: "predictor", fa: "پیش‌گو", en: "Predictor" },
  { id: "oracle", fa: "۳ پیش‌بینی درست پیاپی", en: "3 calls in a row" },
  { id: "lucky", fa: "خوش‌شانس", en: "Lucky" },
  { id: "duelist", fa: "اهل رقابت", en: "Duelist" },
];

export function useEarnedBadges(): string[] {
  const { state } = useApp();
  const [games] = useGames();
  const done = Object.values(state.lessons).filter((l) => l.done).length;
  const list: string[] = [];
  if (state.analyses.length) list.push("first-analysis");
  if (done > 0) list.push("first-lesson");
  if (done >= 5) list.push("scholar");
  if (done >= LESSONS.length) list.push("graduate");
  if (state.streak >= 3) list.push("streak-3");
  if (state.paper.positions.length || state.paper.trades.length) list.push("first-practice");
  return [...list, ...games.badges.filter((b) => !list.includes(b))];
}

/** Compact gold chip with the current level name (for the profile header). */
export function LevelChip() {
  const { state } = useApp();
  const { locale } = useI18n();
  const lv = levelOf(state.xp);
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-ink">
      <IconStar className="size-3.5" />
      {locale === "en" ? lv.name.en : lv.name.fa}
    </span>
  );
}

export function LevelCard() {
  const { state } = useApp();
  const { locale } = useI18n();
  const fa = locale !== "en";
  const lv = levelOf(state.xp);
  const earned = useEarnedBadges();
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow">{fa ? `سطح ${lv.level} از ${LEVELS.length}` : `Level ${lv.level} of ${LEVELS.length}`}</p>
          <p className="text-2xl font-extrabold text-gold">{fa ? lv.name.fa : lv.name.en}</p>
        </div>
        <p className="num text-sm text-muted">
          {state.xp} XP
          {lv.next ? (fa ? ` · ${lv.toNext} تا ${lv.next.fa}` : ` · ${lv.toNext} to ${lv.next.en}`) : ""}
        </p>
      </div>
      <div
        className="h-3 overflow-hidden rounded-full bg-bg-2 ring-1 ring-inset ring-[var(--border)]"
        role="progressbar"
        aria-valuenow={lv.progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full rounded-full bg-gradient-to-l from-gold to-gold-2" style={{ width: `${lv.progress}%` }} />
      </div>
      <ol className="no-scrollbar flex gap-1.5 overflow-x-auto text-[11px]">
        {LEVELS.map((l, i) => (
          <li
            key={l.min}
            className={cn("shrink-0 rounded-full px-2 py-0.5 ring-1 ring-inset", i <= lv.index ? "bg-gold-soft text-fg ring-gold/40" : "text-muted ring-[var(--border)]")}
          >
            {fa ? l.fa : l.en}
          </li>
        ))}
      </ol>
      <div>
        <h3 className="mb-2 text-sm font-bold">{fa ? "نشان‌ها" : "Badges"}</h3>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {BADGES.map((b) => {
            const on = earned.includes(b.id);
            return (
              <li
                key={b.id}
                className={cn(
                  "flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-[var(--r-md)] p-2 text-center text-xs ring-1 ring-inset",
                  on ? "bg-gold-soft font-bold text-fg ring-gold/40" : "text-muted ring-[var(--border)]",
                )}
              >
                {on ? <IconStar className="size-6 text-gold" /> : <IconLock className="size-5 opacity-70" />}
                {fa ? b.fa : b.en}
              </li>
            );
          })}
        </ul>
      </div>
    </Card>
  );
}
