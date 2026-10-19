import { useState } from "react";
import { toast } from "sonner";
import { IconCopy, IconShare, IconTrophy, IconUsers } from "@/components/icons";
import { Button, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatSignedPct } from "@/lib/format";
import { createDuel, duelStatus, makeDuelCode, XP_REWARD } from "@/lib/games";
import { addBadge, DUEL_PARAM, useGames } from "@/lib/games-store";
import { useI18n } from "@/lib/i18n";
import { renderCard, referralLink, shareOrDownload } from "@/lib/share-card";
import { useApp } from "@/lib/store";

/**
 * 7-day paper-trading duel. There is no server sync for duels: each side tracks
 * its own league performance locally and shares a stats card to compare.
 */
export function DuelCard({ equityMicro }: { equityMicro: number }) {
  const { locale, latin } = useI18n();
  const fa = locale !== "en";
  const { state, dispatch } = useApp();
  const [games, update] = useGames();
  const [busy, setBusy] = useState(false);
  const now = Date.now();
  const duel = games.duels.find((d) => now < d.end + 3 * 24 * 3600 * 1000) ?? null;
  const st = duel ? duelStatus(duel, equityMicro, now) : null;
  const link = duel ? `${referralLink(state.referralCode)}&${DUEL_PARAM}=${duel.code}` : "";

  function start(code: string, role: "host" | "guest") {
    update((s) => addBadge({ ...s, pendingDuel: null, duels: [createDuel(code, role, equityMicro, Date.now()), ...s.duels].slice(0, 10) }, "duelist"));
    dispatch({ type: "ADD_XP", amount: XP_REWARD.duel });
    toast(fa ? "دوئل ۷ روزه شروع شد! ⚔️" : "7-day duel started! ⚔️");
  }

  async function shareCard() {
    if (!duel || !st) return;
    setBusy(true);
    const blob = await renderCard({
      kicker: fa ? "دوئل لیگ کاغذی · کریپتویار" : "Paper duel · Cryptoyar",
      title: fa ? `دوئل ${duel.code}` : `Duel ${duel.code}`,
      badge: { text: formatSignedPct(st.pct, "en", true), color: st.pct >= 0 ? "#3ddc84" : "#ff6b63" },
      rows: [
        { label: fa ? "بازدهی من" : "My return", value: formatSignedPct(st.pct, "en", true), color: st.pct >= 0 ? "#3ddc84" : "#ff6b63" },
        { label: fa ? "روزهای باقی‌مانده" : "Days left", value: String(st.daysLeft) },
        { label: fa ? "بازدهی تو؟" : "Your return?", value: "?", color: "#ffc21a" },
      ],
      footer: link.replace(/^https?:\/\//, ""),
    }).catch(() => null);
    setBusy(false);
    if (blob) await shareOrDownload(blob, `cryptoyar-duel-${duel.code}.png`, `${fa ? "بیا دوئل کنیم:" : "Duel me:"} ${link}`);
  }

  async function copy() {
    await navigator.clipboard?.writeText(link).catch(() => undefined);
    toast(fa ? "لینک دوئل کپی شد" : "Duel link copied");
  }

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <span className="icon-chip shrink-0">
          <IconUsers className="size-6" />
        </span>
        <div>
          <p className="eyebrow">{fa ? "دوئل با دوست" : "Duel a friend"}</p>
          <h2 className="section-title mt-0.5">{fa ? "۷ روز رقابت در لیگ کاغذی" : "7-day paper-trading duel"}</h2>
        </div>
      </div>

      {games.pendingDuel && !duel ? (
        <div className="rounded-[var(--r-md)] bg-gold-soft p-3 ring-1 ring-inset ring-gold/40">
          <p className="text-sm font-bold">{fa ? `دوستت تو را به دوئل ${games.pendingDuel} دعوت کرده!` : `You were invited to duel ${games.pendingDuel}!`}</p>
          <Button className="mt-3 w-full" onClick={() => start(games.pendingDuel!, "guest")}>
            {fa ? "قبول دوئل" : "Accept duel"}
          </Button>
        </div>
      ) : null}

      {duel && st ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-[var(--r-md)] bg-bg-2 p-3 ring-1 ring-inset ring-[var(--border)]">
              <p className="text-xs text-muted">{fa ? "بازدهی تو" : "Your return"}</p>
              <p className={cn("num text-2xl font-extrabold", st.pct >= 0 ? "text-buy" : "text-sell")}>{formatSignedPct(st.pct, locale, latin)}</p>
            </div>
            <div className="rounded-[var(--r-md)] bg-bg-2 p-3 ring-1 ring-inset ring-[var(--border)]">
              <p className="text-xs text-muted">{st.done ? (fa ? "وضعیت" : "Status") : fa ? "روز باقی‌مانده" : "Days left"}</p>
              <p className="num text-2xl font-extrabold">{st.done ? (fa ? "تمام شد" : "Done") : st.daysLeft}</p>
            </div>
          </div>
          <p className="num text-xs text-muted" dir="ltr">
            {link}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <Button variant="ghost" onClick={() => void copy()}>
              <IconCopy className="size-5" />
              {fa ? "کپی لینک" : "Copy link"}
            </Button>
            <Button onClick={() => void shareCard()} disabled={busy}>
              <IconShare className="size-5" />
              {fa ? "کارت مقایسه" : "Share card"}
            </Button>
          </div>
        </>
      ) : !games.pendingDuel ? (
        <Button onClick={() => start(makeDuelCode(), "host")}>
          <IconTrophy className="size-5" />
          {fa ? "ساخت دوئل و دعوت دوست" : "Start a duel"}
        </Button>
      ) : null}
      <p className="text-xs text-muted">
        {fa
          ? "هر نفر عملکرد خودش را روی دستگاه خودش می‌بیند؛ برای مقایسه، کارت نتیجه را برای هم بفرستید."
          : "Each player tracks their own result on their device; swap result cards to compare."}
      </p>
    </Card>
  );
}
