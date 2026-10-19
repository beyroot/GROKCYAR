import { useState } from "react";
import { toast } from "sonner";
import { IconGift } from "@/components/icons";
import { Button, Card } from "@/components/ui";
import { tehranDay } from "@/lib/format";
import { canSpin, pickPrize, WHEEL_PRIZES } from "@/lib/games";
import { addBadge, useGames } from "@/lib/games-store";
import { useI18n } from "@/lib/i18n";
import { useApp } from "@/lib/store";

const SLICE = 360 / WHEEL_PRIZES.length;
const COLORS = ["#11295a", "#18346c"];

/** One spin per Tehran day. Prizes are XP (synced to the account) and a badge — nothing else is granted. */
export function LuckyWheel() {
  const { locale } = useI18n();
  const fa = locale !== "en";
  const { dispatch } = useApp();
  const [games, update] = useGames();
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState<number | null>(null);
  const today = tehranDay();
  const can = canSpin(games.lastSpinDay, today);

  function spin() {
    if (!can || spinning) return;
    const idx = pickPrize(Math.random());
    // Pointer is at the top; land slice centre under it.
    const target = 360 * 6 + (360 - (idx * SLICE + SLICE / 2));
    setSpinning(true);
    setWon(null);
    setAngle((a) => a - (a % 360) + target);
    update((s) => ({ ...s, lastSpinDay: today }));
    window.setTimeout(() => {
      const prize = WHEEL_PRIZES[idx];
      setSpinning(false);
      setWon(idx);
      dispatch({ type: "ADD_XP", amount: prize.xp });
      update((s) => {
        const next = { ...s, spins: [{ day: today, prizeId: prize.id }, ...s.spins].slice(0, 30) };
        return prize.badge ? addBadge(next, prize.badge) : next;
      });
      toast(fa ? `🎉 بردی: ${prize.fa}` : `🎉 You won: ${prize.en}`);
    }, 4200);
  }

  const gradient = `conic-gradient(${WHEEL_PRIZES.map((_, i) => `${COLORS[i % 2]} ${i * SLICE}deg ${(i + 1) * SLICE}deg`).join(", ")})`;

  return (
    <Card className="flex flex-col items-center gap-4">
      <div className="w-full">
        <p className="eyebrow">{fa ? "گردونهٔ روزانه" : "Daily wheel"}</p>
        <h2 className="section-title mt-0.5">{fa ? "هر روز یک بار بچرخان" : "One spin a day"}</h2>
      </div>
      <div className="relative size-64">
        <span aria-hidden="true" className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 border-x-[12px] border-t-[20px] border-x-transparent border-t-gold drop-shadow" />
        <div
          className="relative size-full rounded-full ring-4 ring-gold/60"
          style={{
            background: gradient,
            transform: `rotate(${angle}deg)`,
            transition: spinning ? "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
          }}
        >
          {WHEEL_PRIZES.map((p, i) => (
            <span
              key={p.id}
              className="absolute left-1/2 top-1/2 origin-left text-[11px] font-bold text-fg"
              style={{ transform: `rotate(${i * SLICE + SLICE / 2 - 90}deg) translateX(38px)`, width: 84 }}
            >
              {p.badge ? "⭐ " : ""}
              {p.xp} XP
            </span>
          ))}
          <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink shadow-lg">
            <IconGift className="size-7" />
          </span>
        </div>
      </div>
      {won != null ? (
        <p className="text-lg font-extrabold text-gold" role="status">
          {fa ? `جایزه‌ات: ${WHEEL_PRIZES[won].fa}` : `Prize: ${WHEEL_PRIZES[won].en}`}
        </p>
      ) : null}
      <Button className="w-full" onClick={spin} disabled={!can || spinning}>
        {spinning ? (fa ? "در حال چرخش…" : "Spinning…") : can ? (fa ? "بچرخان" : "Spin") : fa ? "فردا دوباره بیا" : "Come back tomorrow"}
      </Button>
      <p className="text-center text-xs text-muted">{fa ? "جایزه‌ها امتیاز تجربه (XP) و نشان‌اند." : "Prizes are XP and badges."}</p>
    </Card>
  );
}
