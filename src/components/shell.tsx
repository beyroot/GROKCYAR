import type { ReactNode } from "react";
import { IconChevronRight, IconCredits, IconHome, IconTrophy, IconMarket, IconProfile, IconAnalysis } from "@/components/icons";
import { tapHeader } from "@/lib/account.functions";
import { useApp } from "@/lib/store";
import { toast } from "sonner";
import { useNav, type TabName } from "@/components/nav";
import { UserButton } from "@/lib/auth/gates";
import { useI18n } from "@/lib/i18n";
import { CreditPill } from "@/components/ui";

const TABS: { id: TabName; icon: typeof IconHome }[] = [
  { id: "home", icon: IconHome },
  { id: "market", icon: IconMarket },
  { id: "yar", icon: IconAnalysis },
  { id: "league", icon: IconTrophy },
  { id: "me", icon: IconProfile },
];

export function Shell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const { state, dispatch } = useApp();
  const { view, tab, pop, canPop, push } = useNav();
  const active: TabName =
    view.name === "symbol" ? "market" : TABS.some((item) => item.id === view.name) ? (view.name as TabName) : "me";

  function onBrand() {
    void tapHeader()
      .then((res) => {
        if (res.admin) {
          dispatch({ type: "SET_ADMIN", admin: true });
          toast(t.admin.unlocked);
        }
      })
      .catch(() => undefined);
  }

  return (
    <div className="min-h-dvh bg-transparent text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-xl focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        رفتن به محتوا
      </a>
      <div className="mx-auto flex min-h-dvh max-w-7xl">
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-e border-[var(--hair)] px-4 py-6 md:flex">
          <button type="button" className="mb-8 flex items-center px-2" onClick={onBrand} aria-label="کریپتویار">
            <img src="/brand/lockup-h.jpg" alt="" className="h-9 w-auto rounded-md" />
          </button>
          <nav aria-label="main" className="flex flex-col gap-1">
            {TABS.map((item) => {
              const Icon = item.icon;
              const on = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => tab(item.id)}
                  aria-current={on ? "page" : undefined}
                  className="side-item"
                >
                  <Icon className="size-5" />
                  {t.nav[item.id]}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => push({ name: "credits" })}
            className="glass-card mt-6 flex items-center gap-3 p-3 text-start"
          >
            <span className="icon-chip size-10">
              <IconCredits className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="eyebrow block">{t.me.credits}</span>
              <span className="num text-lg font-bold">{state.credits}</span>
            </span>
          </button>
          <div className="mt-auto border-t border-[var(--hair)] px-1 pt-4">
            <UserButton />
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="appbar sticky top-0 z-40">
            <div className="mx-auto flex h-16 w-full max-w-lg items-center gap-2 px-4 md:max-w-4xl md:px-8">
              {canPop ? (
                <button
                  type="button"
                  aria-label={t.back}
                  onClick={pop}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-surface text-fg ring-1 ring-[var(--border)] transition-colors hover:bg-surface-2"
                >
                  <IconChevronRight className="size-5 rtl:-scale-x-100" />
                </button>
              ) : null}
              <button type="button" onClick={onBrand} className="min-w-0 flex-1 md:hidden" aria-label="کریپتویار">
                <img src="/brand/lockup-h.jpg" alt="کریپتویار" className="h-8 w-auto max-w-full rounded-md object-contain object-right" />
              </button>
              <span className="hidden flex-1 md:block" />
              <button type="button" onClick={() => push({ name: "credits" })} className="rounded-full">
                <CreditPill value={state.credits} />
              </button>
            </div>
          </header>
          <main id="main" className="mx-auto w-full min-w-0 max-w-lg flex-1 px-4 pt-5 pb-nav md:max-w-4xl md:px-8 md:pt-8 md:pb-12">
            {children}
          </main>
        </div>
      </div>
      <nav aria-label="tabs" className="tabbar fixed inset-x-0 bottom-0 z-30 md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5">
          {TABS.map((item) => {
            const Icon = item.icon;
            const on = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => tab(item.id)}
                aria-current={on ? "page" : undefined}
                className="tab-item isolate"
              >
                <Icon className="size-[22px]" />
                {t.nav[item.id]}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
