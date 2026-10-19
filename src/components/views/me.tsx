import { LevelCard, LevelChip } from "@/components/features/level-card";
import { LBankBanner } from "@/components/lbank-banner";
import type { ComponentType, SVGProps } from "react";
import {
  IconBell,
  IconEducation,
  IconFileText,
  IconProfile,
  IconDiamond,
  IconScale,
  IconSettings,
  IconShieldCheck,
  IconChartUp,
  IconWallet,
  BrandMark, IconChevronLeft, IconCredits, IconReferral, IconDumbbell } from "@/components/icons";
import { useNav, type View } from "@/components/nav";
import { Card, PageHead } from "@/components/ui";
import { UserButton } from "@/lib/auth/gates";
import { useI18n } from "@/lib/i18n";
import { useApp } from "@/lib/store";

type Glyph = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

export function Me() {
  const { t } = useI18n();
  const { state } = useApp();
  const { push } = useNav();
  const items: { view: View; label: string; icon: Glyph }[] = [
    { view: { name: "profile" }, label: t.me.profile, icon: IconProfile },
    { view: { name: "academy" }, label: t.me.academy, icon: IconEducation },
    { view: { name: "hunt" }, label: t.me.hunt, icon: IconDumbbell },
    { view: { name: "journal" }, label: t.me.journal, icon: IconFileText },
    { view: { name: "alerts" }, label: t.me.alerts, icon: IconBell },
    { view: { name: "portfolio" }, label: t.me.portfolio, icon: IconWallet },
    { view: { name: "plans" }, label: t.me.plans, icon: IconDiamond },
    { view: { name: "credits" }, label: t.me.credits, icon: IconCredits },
    { view: { name: "referral" }, label: t.me.referral, icon: IconReferral },
    { view: { name: "track" }, label: t.me.track, icon: IconChartUp },
    { view: { name: "settings" }, label: t.me.settings, icon: IconSettings },
    { view: { name: "legal" }, label: t.me.legal, icon: IconScale },
    ...(state.admin ? [{ view: { name: "admin" } as View, label: t.me.admin, icon: IconShieldCheck }] : []),
  ];

  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.me.title} />
      <Card className="flex items-center gap-3">
        <span className="grid size-14 place-items-center rounded-[var(--r-lg)] bg-bg-2 ring-1 ring-gold/30">
          <BrandMark className="h-8 w-8" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 text-xl font-extrabold">
            {t.hello}
            <LevelChip />
          </p>
          <p className="text-sm text-muted">
            {t.xp} {state.xp}
          </p>
          {state.phoneLast4 ? (
            <p className="num text-xs text-muted">
              {t.me.phone} ····{state.phoneLast4}
            </p>
          ) : (
            <p className="text-xs text-muted">{t.profilePage.missing}</p>
          )}
        </div>
        <UserButton />
      </Card>
      <LevelCard />
      <LBankBanner context="me" compact className="mt-2" />
      <ul className="group-list mt-2 md:grid md:grid-cols-2">
        {items.map((item) => (
          <li key={item.label} className="group-row md:[&:nth-child(2)]:shadow-none">
          <button
            type="button"
            onClick={() => push(item.view)}
            className="flex min-h-14 w-full items-center gap-3 px-4 py-2 text-start text-base font-medium transition-colors hover:bg-surface-2"
          >
            <span className="icon-chip size-10">
              <item.icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">{item.label}</span>
            <IconChevronLeft className="size-5 text-muted ltr:-scale-x-100" />
          </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
