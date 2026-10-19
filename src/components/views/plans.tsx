import { LBankBanner } from "@/components/lbank-banner";
import { IconDiamond } from "@/components/icons";
import { toast } from "sonner";
import type { ReactNode } from "react";
import { useNav } from "@/components/nav";
import { Button, Card, PageHead } from "@/components/ui";
import { requestMembership } from "@/lib/account.functions";
import { useI18n } from "@/lib/i18n";
import { allows, PLAN_RULES, type PlanId } from "@/lib/plans";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/cn";

const ORDER: PlanId[] = ["free", "plus", "pro"];

export function Plans() {
  const { t } = useI18n();
  const { pop } = useNav();
  const { state, dispatch } = useApp();

  async function choose(plan: "plus" | "pro") {
    const res = await requestMembership({ data: { plan } }).catch(() => null);
    if (!res?.ok) {
      toast(t.yar.failed);
      return;
    }
    dispatch({
      type: "ADD_ORDER",
      order: {
        id: res.id,
        productId: plan,
        method: "plan",
        status: "pending_review",
        credits: 0,
        tracking: res.tracking,
        note: "",
        at: Date.now(),
      },
    });
    toast(t.plans.sent);
  }

  return (
    <div className="flex flex-col gap-3">
      <PageHead title={t.plans.title} onBack={pop} />
      <p className="text-sm text-muted">{t.plans.note}</p>
      {ORDER.map((id, index) => {
        const rule = PLAN_RULES[id];
        const on = state.plan === id;
        return (
          <div key={id} className="cy-in" style={{ animationDelay: `${index * 70}ms` }}>
            <Card className={cn("relative", id === "pro" && "card-hero", on && "border-gold")}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-xl font-extrabold">
                <span className="icon-chip size-10">
                  <IconDiamond className="size-5" />
                </span>
                {t.plans[id]}
              </h2>
              {on ? <span className="rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-ink">{t.plans.current}</span> : null}
            </div>
            <p className="mt-3 text-base leading-7 text-muted">{id === "free" ? t.plans.freeBody : id === "plus" ? t.plans.plusBody : t.plans.proBody}</p>
            <p className="num mt-2 text-xs text-muted">
              {rule.analysesPerDay} / {t.yar.proFree}
            </p>
            {id !== "free" && !on ? (
              <Button className="mt-4 w-full" onClick={() => void choose(id)}>
                {t.plans.choose}
              </Button>
            ) : null}
            </Card>
          </div>
        );
      })}
      <LBankBanner context="plans" compact className="mt-2 opacity-95" />
    </div>
  );
}

export function PlanGate({
  feature,
  children,
}: {
  feature: "league" | "journal" | "alerts" | "portfolio" | "deep";
  children: ReactNode;
}) {
  const { t } = useI18n();
  const { push } = useNav();
  const { state } = useApp();
  if (allows(state.plan, feature)) return children;
  return (
    <div className="cy-in flex flex-col gap-3">
      <h1 className="text-2xl font-semibold">{t.plans.locked}</h1>
      <p className="text-sm text-muted">{t.plans.note}</p>
      <Button onClick={() => push({ name: "plans" })}>{t.plans.title}</Button>
    </div>
  );
}
