import { useState } from "react";
import { toast } from "sonner";
import { IconShare } from "@/components/icons";
import { Button } from "@/components/ui";
import { tradeLevels, type Bias } from "@/lib/engine";
import { formatPx } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { referralLink, renderCard, shareOrDownload } from "@/lib/share-card";
import { useApp } from "@/lib/store";

/** Share a BUY/SELL signal as a branded PNG. Renders nothing for WAIT. */
export function ShareSignalButton({ signal }: { signal: { symbol: string; bias: Bias; entry: number; stop: number; targets: number[]; confidence: number } }) {
  const { locale } = useI18n();
  const { state } = useApp();
  const [busy, setBusy] = useState(false);
  const levels = tradeLevels(signal);
  if (!levels) return null;
  const fa = locale !== "en";
  const buy = signal.bias === "BUY";
  const link = referralLink(state.referralCode);

  async function go() {
    if (!levels) return;
    setBusy(true);
    const blob = await renderCard({
      kicker: fa ? "سیگنال یار · کریپتویار" : "Yar signal · Cryptoyar",
      title: `${signal.symbol}/USDT`,
      badge: { text: buy ? (fa ? "خرید" : "BUY") : fa ? "فروش" : "SELL", color: buy ? "#3ddc84" : "#ff6b63" },
      rows: [
        { label: fa ? "ورود" : "Entry", value: formatPx(levels.entry, "en", true) },
        { label: fa ? "حد ضرر" : "Stop", value: formatPx(levels.stop, "en", true), color: "#ff6b63" },
        { label: fa ? "هدف‌ها" : "Targets", value: levels.targets.map((n) => formatPx(n, "en", true)).join(" · "), color: "#3ddc84" },
        { label: fa ? "اعتماد" : "Confidence", value: `${Math.round(signal.confidence)}%`, color: "#ffc21a" },
      ],
      footer: link.replace(/^https?:\/\//, ""),
    }).catch(() => null);
    setBusy(false);
    if (!blob) {
      toast(fa ? "ساخت تصویر انجام نشد" : "Couldn't create the image");
      return;
    }
    const res = await shareOrDownload(blob, `cryptoyar-${signal.symbol}.png`, `${fa ? "سیگنال" : "Signal"} ${signal.symbol} — ${link}`);
    if (res === "downloaded") toast(fa ? "تصویر سیگنال دانلود شد" : "Signal image downloaded");
  }

  return (
    <Button variant="ghost" onClick={() => void go()} disabled={busy}>
      <IconShare className="size-5" />
      {busy ? "…" : fa ? "اشتراک‌گذاری تصویر سیگنال" : "Share signal image"}
    </Button>
  );
}
