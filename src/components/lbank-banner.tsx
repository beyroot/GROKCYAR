import { useEffect, useState, type ComponentType } from "react";
import { IconChartUp, IconClose, IconExternalLink, IconSparkles, IconTrophy, IconEducation, IconWallet, type IconProps } from "@/components/icons";
import { cn } from "@/lib/cn";

export const LBANK_URL = "https://lbank.com/ref/5F8VZ";
const COOLDOWN_MS = 24 * 60 * 60 * 1000;
const KEY = (id: string) => `cy.lbank.dismissed.${id}`;

export type LBankContext = "signal" | "move" | "league" | "lesson" | "home" | "me" | "plans" | "referral";

const COPY: Record<LBankContext, { title: string; body: string; icon: ComponentType<IconProps> }> = {
  signal: { title: "این سیگنال را واقعی معامله کن", body: "تحلیلت آماده است؛ اگر قانعت کرد، در صرافی اجرایش کن.", icon: IconSparkles },
  move: { title: "از این حرکت جا نمان", body: "بازار در حال حرکت است؛ حساب صرافی‌ات را از قبل آماده داشته باش.", icon: IconChartUp },
  league: { title: "سود واقعی بگیر", body: "در لیگ کاغذی تمرین کردی؛ وقتی آماده بودی با مبلغ کم شروع کن.", icon: IconTrophy },
  lesson: { title: "وقت عمل", body: "درس را تمام کردی؛ حالا آموخته‌ها را با حجم کوچک امتحان کن.", icon: IconEducation },
  home: { title: "حساب صرافی نداری؟", body: "با لینک کریپتویار در LBank ثبت‌نام کن.", icon: IconWallet },
  me: { title: "صرافی پیشنهادی کریپتویار", body: "ثبت‌نام در LBank با لینک اختصاصی ما.", icon: IconWallet },
  plans: { title: "صرافی پیشنهادی", body: "برای معامله واقعی می‌توانی از LBank استفاده کنی.", icon: IconWallet },
  referral: { title: "دوستانت را به صرافی هم ببر", body: "ثبت‌نام در LBank با لینک کریپتویار.", icon: IconWallet },
};

/** Reads whether this placement was dismissed within the cooldown window (client-only). */
function useDismissed(id: string, dismissible: boolean) {
  const [hidden, setHidden] = useState(dismissible); // hidden until hydrated to avoid a flash
  useEffect(() => {
    if (!dismissible) return;
    try {
      const at = Number(localStorage.getItem(KEY(id)) || 0);
      setHidden(Date.now() - at < COOLDOWN_MS);
    } catch {
      setHidden(false);
    }
  }, [id, dismissible]);
  const dismiss = () => {
    try {
      localStorage.setItem(KEY(id), String(Date.now()));
    } catch {
      /* storage unavailable: hide for this session only */
    }
    setHidden(true);
  };
  return { hidden, dismiss };
}

/**
 * LBank signup banner. `when` lets callers gate it on an app-state trigger
 * (e.g. after N analyses); dismissing hides that placement for 24h.
 */
export function LBankBanner({
  context,
  when = true,
  compact = false,
  dismissible = !compact,
  className,
}: {
  context: LBankContext;
  when?: boolean;
  compact?: boolean;
  dismissible?: boolean;
  className?: string;
}) {
  const { hidden, dismiss } = useDismissed(context, dismissible);
  if (!when || hidden) return null;
  const copy = COPY[context];
  const Icon = copy.icon;

  if (compact) {
    return (
      <aside aria-label="LBank" className={cn("glass-card flex items-center gap-3 p-3", className)}>
        <span className="icon-chip size-10 shrink-0">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">{copy.title}</p>
          <p className="text-xs text-muted">جایزه ثبت‌نام به تتر (USDT)</p>
        </div>
        <a
          href={LBANK_URL}
          target="_blank"
          rel="noopener sponsored"
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[var(--r-md)] bg-gold px-3 text-sm font-bold text-ink hover:bg-gold-2"
        >
          ثبت‌نام
          <IconExternalLink className="size-4" />
        </a>
      </aside>
    );
  }

  return (
    <aside aria-label="LBank" className={cn("card-hero cy-in relative p-4 md:p-5", className)}>
      {dismissible ? (
        <button
          type="button"
          onClick={dismiss}
          aria-label="بستن"
          className="absolute top-2.5 end-2.5 grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
        >
          <IconClose className="size-4" />
        </button>
      ) : null}
      <div className="flex items-start gap-3 pe-8">
        <span className="icon-chip shrink-0">
          <Icon className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-wide text-gold">LBank · همکار کریپتویار</p>
          <h3 className="mt-0.5 text-lg font-extrabold leading-snug">{copy.title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted">{copy.body}</p>
          <p className="mt-1 text-sm leading-6 text-fg">با ثبت‌نام از این لینک، از جایزه ثبت‌نام LBank به تتر (USDT) بهره‌مند شو.</p>
        </div>
      </div>
      <a
        href={LBANK_URL}
        target="_blank"
        rel="noopener sponsored"
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--r-md)] bg-gold px-5 text-[0.9375rem] font-bold text-ink shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--gold)_80%,transparent)] transition-colors hover:bg-gold-2"
      >
        ثبت‌نام در LBank
        <IconExternalLink className="size-[18px]" />
      </a>
    </aside>
  );
}
